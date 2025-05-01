import io
from fastapi import FastAPI, File, UploadFile
from fastapi.responses import JSONResponse
from PIL import Image
import torch
import torchvision.transforms as transforms
import torch.nn.functional as F
import segmentation_models_pytorch as smp

app = FastAPI()

def load_model():
    NUM_CLASSES = 10
    model = smp.DeepLabV3Plus(
        encoder_name="resnet50", 
        encoder_weights="imagenet",
        in_channels=3,
        classes=NUM_CLASSES
    )
    model.load_state_dict(torch.load("./weights.pth", map_location=torch.device("cpu")))
    model.eval()
    return model

model = load_model()

def preprocess_image(image: Image.Image):
    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])
    return transform(image).unsqueeze(0)

def process_model_output(output):
    predicted_classes = output.argmax(dim=1).squeeze(0)
    unique_classes, counts = torch.unique(predicted_classes, return_counts=True)


    most_common_class = unique_classes[counts.argmax()].item()
    return most_common_class

@app.post("/analyze")
async def analyze_image(image: UploadFile = File(...)):
    try:

        contents = await image.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")


        img_tensor = preprocess_image(img)


        with torch.no_grad():
            predictions = model(img_tensor)


        most_common_class = process_model_output(predictions)


        return JSONResponse(content={"predicted_class": most_common_class})

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})