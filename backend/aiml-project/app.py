import os
import numpy as np
from io import BytesIO
import requests
from flask import Flask, request, jsonify
from tensorflow.keras.utils import load_img, img_to_array
from tensorflow.keras import layers, models
from tensorflow.keras.preprocessing.image import ImageDataGenerator

IMG_SIZE = (128, 128)

# === Load model ===
model = models.Sequential([
    layers.Input(shape=(128, 128, 3)),
    layers.Conv2D(32, (3, 3), activation="relu"),
    layers.MaxPooling2D((2, 2)),

    layers.Conv2D(64, (3, 3), activation="relu"),
    layers.MaxPooling2D((2, 2)),

    layers.Conv2D(128, (3, 3), activation="relu"),
    layers.MaxPooling2D((2, 2)),

    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dropout(0.5),
    layers.Dense(1, activation="sigmoid")
])

model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])

if os.path.exists("model.h5"):
    model.load_weights("model.h5")

app = Flask(__name__)

# ✅ Predict using uploaded file
@app.route("/predict", methods=["POST"])
def predict_file():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    img = load_img(BytesIO(file.read()), target_size=IMG_SIZE)
    img_array = img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    prediction = model.predict(img_array)[0][0]

    label = "fresh" if prediction < 0.5 else "spoiled"
    confidence = 1 - prediction if prediction < 0.5 else prediction

    return jsonify({"prediction": label, "confidence": float(confidence)})

# ✅ Predict using Cloudinary URL
@app.route("/predict-url", methods=["POST"])
def predict_url():
    data = request.get_json()
    if "url" not in data:
        return jsonify({"error": "No URL provided"}), 400

    image_url = data["url"]

    # Download image from Cloudinary
    response = requests.get(image_url)
    img = load_img(BytesIO(response.content), target_size=IMG_SIZE)

    img_array = img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    prediction = model.predict(img_array)[0][0]

    label = "fresh" if prediction < 0.5 else "spoiled"
    confidence = 1 - prediction if prediction < 0.5 else prediction

    return jsonify({"prediction": label, "confidence": float(confidence)})

if __name__ == "__main__":
    app.run(port=5001, debug=True)
