import os
import re
import json
import pandas as pd
from PyPDF2 import PdfReader
from tqdm import tqdm
from src.risk_engine import calculate_risk

# PATHS (VERY IMPORTANT - CONNECTED WITH NODE)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
UPLOAD_FOLDER = os.path.join(BASE_DIR, "..", "uploads")
OUTPUT_FOLDER = os.path.join(BASE_DIR, "..", "output")

os.makedirs(OUTPUT_FOLDER, exist_ok=True)


def extract_text_from_pdf(file_path):
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() or ""
    return text


def extract_data_from_text(text):
    data = {}

    # Concrete Grade
    concrete = re.search(r"M\d{2}", text)
    if concrete:
        data["concrete_grade"] = concrete.group()
    else:
        data["concrete_grade"] = "M20"

    # Seismic Zone
    zone = re.search(r"Zone\s*[IVX]+", text)
    if zone:
        data["seismic_zone"] = zone.group()
    else:
        data["seismic_zone"] = "Zone III"

    # Floors
    floors = re.search(r"(\d+)\s*(Floors|Storey|Storeys|Stories)", text, re.IGNORECASE)
    if floors:
        data["floors"] = floors.group(1)
    else:
        data["floors"] = 1

    return data


all_results = []

print("\n📂 Reading files from:", UPLOAD_FOLDER)

for file in tqdm(os.listdir(UPLOAD_FOLDER)):
    if file.endswith(".pdf"):
        file_path = os.path.join(UPLOAD_FOLDER, file)

        print(f"\n📄 Processing: {file}")

        text = extract_text_from_pdf(file_path)
        extracted_data = extract_data_from_text(text)

        risk_result = calculate_risk(extracted_data)

        final = {
            "File Name": file,
            "Concrete Grade": extracted_data["concrete_grade"],
            "Seismic Zone": extracted_data["seismic_zone"],
            "Floors": extracted_data["floors"],
            **risk_result
        }

        all_results.append(final)

# ✅ SAVE JSON
json_path = os.path.join(OUTPUT_FOLDER, "SIH_Risk_Data.json")
with open(json_path, "w") as json_file:
    json.dump(all_results, json_file, indent=4)

# ✅ SAVE CSV
csv_path = os.path.join(OUTPUT_FOLDER, "SIH_Risk_Report.csv")
df = pd.DataFrame(all_results)
df.to_csv(csv_path, index=False)

print("\n✅ ALL DONE SUCCESSFULLY")
print("📄 JSON Saved at:", json_path)
print("📊 CSV Saved at:", csv_path)
