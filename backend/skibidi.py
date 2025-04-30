import io
from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from PIL import Image
import torch
import torchvision.transforms as transforms
# import your_model_module  # Custom module to load and predict with your model
    
# Initialize FastAPI app
app = FastAPI()

# Model loading function
def load_model():
    model = torch.load('weights.pth')  # Adjust path and model
    model.eval()  # Set model to evaluation mode
    return model

# Load model at startup
model = load_model()

# Preprocessing function (you can adjust this based on your model's needs)
def preprocess_image(image: Image.Image):
    transform = transforms.Compose([
        transforms.Resize((224, 224)),  # Resize as per your model's input size
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])  # Adjust based on your model
    ])
    return transform(image).unsqueeze(0)  # Add batch dimension

@app.post("/analyze")
async def analyze_image(image: UploadFile = File(...)):
    try:
        # Read the image file
        contents = await image.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")  # Convert to RGB

        # Preprocess and run model
        img_tensor = preprocess_image(img)
        with torch.no_grad():
            predictions = model(img_tensor)  # Run the model (replace with your model logic)

        # Assuming your model outputs logits or probabilities:
        predicted_class = predictions.argmax(dim=1).item()  # Example for classification tasks

        return JSONResponse(content={"predicted_class": predicted_class})

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})
