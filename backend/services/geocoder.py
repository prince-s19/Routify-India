import os
import requests
from dotenv import load_dotenv

load_dotenv()
GEOAPIFY_KEY = os.environ.get("GEOAPIFY_KEY", "")

def geocode_query(text):
    if not GEOAPIFY_KEY:
        return []
    url = f"https://api.geoapify.com/v1/geocode/autocomplete?text={text}&filter=countrycode:in&limit=6&apiKey={GEOAPIFY_KEY}"
    res = requests.get(url)
    if res.status_code == 200:
        data = res.json()
        results = []
        for feature in data.get("features", []):
            props = feature.get("properties", {})
            results.append({
                "name": props.get("formatted", ""),
                "lat": props.get("lat"),
                "lon": props.get("lon"),
                "district": props.get("county", ""),
                "state": props.get("state", "")
            })
        return results
    return []

def reverse_geocode(lat, lon):
    if not GEOAPIFY_KEY:
        return "Unknown Location"
    url = f"https://api.geoapify.com/v1/geocode/reverse?lat={lat}&lon={lon}&apiKey={GEOAPIFY_KEY}"
    res = requests.get(url)
    if res.status_code == 200:
        data = res.json()
        if data.get("features"):
            return data["features"][0]["properties"].get("formatted", "Unknown Location")
    return "Unknown Location"

def resolve_pincode(pincode):
    url = f"https://api.postalpincode.in/pincode/{pincode}"
    res = requests.get(url)
    if res.status_code == 200:
        data = res.json()
        if data and data[0].get("Status") == "Success":
            po = data[0]["PostOffice"][0]
            search_str = f"{po.get('Name')}, {po.get('District')}, {po.get('State')}"
            coords = geocode_query(search_str)
            if coords:
                return {"name": search_str, "lat": coords[0]["lat"], "lon": coords[0]["lon"]}
    return None
