import pandas as pd
import streamlit as st

# -----------------------------
# Symptom → department
# -----------------------------

SYMPTOM_RULES = {
    "chest pain": "Cardiology",
    "heart pain": "Cardiology",
    "breathlessness": "Cardiology",
    "breathing difficulty": "Cardiology",
    "fracture": "Orthopedics",
    "joint pain": "Orthopedics",
    "fever": "General Medicine",
    "cough": "General Medicine",
    "cold": "General Medicine",
    "skin rash": "Dermatology",
    "itching": "Dermatology",
    "child fever": "Pediatrics",
    "pregnancy": "Gynecology",
    "ear pain": "ENT",
}

DEFAULT_DEPARTMENT = "General Medicine"

def predict_department(text: str) -> str:
    text = text.lower()
    for k, v in SYMPTOM_RULES.items():
        if k in text:
            return v
    return DEFAULT_DEPARTMENT


# -----------------------------
# Load CSV
# -----------------------------

CSV_PATH = "HospitalsInIndia.csv"

try:
    df = pd.read_csv(CSV_PATH)
except Exception as e:
    st.error(f"Error loading {CSV_PATH}: {e}")
    st.stop()

# Expect columns: Hospital | State | City | LocalAddress

# -----------------------------
# Streamlit UI
# -----------------------------

st.title("🏥 Hospital Recommendation System")

symptoms = st.text_area(
    "Describe your symptoms:",
    placeholder="e.g. chest pain"
)

city = st.text_input(
    "Enter your city:",
    placeholder="e.g. Chennai"
).strip()

if st.button("Find Hospitals"):
    if not symptoms or not city:
        st.error("Please enter both symptoms and city.")
    else:
        dept = predict_department(symptoms)
        st.success(f"Predicted department: **{dept}**")

        filtered = df[df["City"].str.lower() == city.lower()]

        if filtered.empty:
            st.warning("No hospitals found in this city. Check spelling (exact as in dataset).")
        else:
            st.write("### Hospitals in this city:")
            for _, row in filtered.iterrows():
                name = row["Hospital"]
                address = str(row["LocalAddress"])
                state = row["State"]
                city_name = row["City"]

                query = f"{name} {address} {city_name} {state}".replace(" ", "+")
                maps_link = f"https://www.google.com/maps/search/?api=1&query={query}"

                st.markdown(f"#### {name}")
                st.write(f"📍 {address}, {city_name}, {state}")
                st.markdown(f"[Open in Google Maps]({maps_link})")
                st.write("---")