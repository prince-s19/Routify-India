import requests
import re

def get_route(from_lat, from_lon, to_lat, to_lon):
    url = f"http://router.project-osrm.org/route/v1/driving/{from_lon},{from_lat};{to_lon},{to_lat}?overview=full&geometries=geojson&steps=true&alternatives=true"
    res = requests.get(url)
    if res.status_code == 200:
        data = res.json()
        if data.get("code") == "Ok" and data.get("routes"):
            route = data["routes"][0]
            distance = route["distance"] / 1000.0  # km
            duration = route["duration"] / 60.0  # minutes
            geometry = route["geometry"]
            
            steps = []
            roads = set()
            
            for leg in route.get("legs", []):
                for step in leg.get("steps", []):
                    dist_m = step["distance"]
                    instruction = step.get("maneuver", {}).get("instruction") or f"{step.get('maneuver', {}).get('type')} {step.get('name', '')}"
                    
                    # Detect highways
                    nh_matches = re.findall(r"\bNH[- ]?\d+\b", instruction)
                    sh_matches = re.findall(r"\bSH[- ]?\d+\b", instruction)
                    
                    for match in nh_matches:
                        roads.add(match.replace(" ", "-"))
                        instruction = instruction.replace(match, f"<b>{match}</b>")
                    for match in sh_matches:
                        roads.add(match.replace(" ", "-"))
                        instruction = instruction.replace(match, f"<b>{match}</b>")
                        
                    steps.append({
                        "instruction": instruction,
                        "distance_m": dist_m
                    })
            
            # Alternative routes simply geometry
            alternatives = []
            for alt in data["routes"][1:]:
                alternatives.append({
                    "distance": alt["distance"] / 1000.0,
                    "duration": alt["duration"] / 60.0,
                    "geometry": alt["geometry"]
                })
                
            return {
                "distance_km": distance,
                "duration_min": duration,
                "geometry": geometry,
                "steps": steps,
                "roads": list(roads),
                "alternatives": alternatives
            }
    return None
