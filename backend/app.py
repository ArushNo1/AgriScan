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
    """
    Process the model's output to calculate probabilities and determine the top issue.
    """
    # Apply softmax to get probabilities for each class
    probabilities = F.softmax(output, dim=1).squeeze(0)  # Shape: [num_classes, height, width]

    # Calculate the average probability for each class across the entire image
    class_probabilities = probabilities.mean(dim=(1, 2))  # Shape: [num_classes]

    # Find the class with the highest probability
    sorted_indices = torch.argsort(class_probabilities, descending=True)
    top_class_index = sorted_indices[0].item()  # Most probable class
    top_class_probability = class_probabilities[top_class_index].item()

    # Check if the top class is "background" (index 0) and its probability is less than 80%
    if top_class_index == 0 and top_class_probability < 0.8:
        # Select the second most probable class
        second_class_index = sorted_indices[1].item()  # Second most probable class
        top_class_index = second_class_index
        top_class_probability = class_probabilities[second_class_index].item()

    # Convert probabilities to a dictionary with class labels
    probabilities_dict = {
        class_labels[i]: class_probabilities[i].item()
        for i in range(len(class_labels))
    }

    return top_class_index, top_class_probability, probabilities_dict

class_labels = [
    "background", "weed_cluster", "double_plant", "drydown", 
    "endrow", "nutrient_deficiency", "planter_skip", 
    "storm_damage", "water", "weed_patch"
]

@app.post("/analyze")
async def analyze_image(image: UploadFile = File(...)):
    try:
        # Read and preprocess the image
        contents = await image.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")
        img_tensor = preprocess_image(img)

        # Run the model
        with torch.no_grad():
            predictions = model(img_tensor)

        # Process the model output
        top_class_index, top_class_probability, probabilities_dict = process_model_output(predictions)

        # Safeguard against invalid class indices
        if 0 <= top_class_index < len(class_labels):
            top_issue = class_labels[top_class_index]
        else:
            top_issue = "Unknown class"

        return JSONResponse(content={
            "top_issue": top_issue,
            "top_issue_probability": top_class_probability,
            "probabilities": probabilities_dict
        })

    except Exception as e:
        return JSONResponse(status_code=500, content={"error": str(e)})