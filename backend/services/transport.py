import math

def calculate_modes(distance_km, duration_min, state_name):
    # Car
    car_time = duration_min
    car_fuel = round((distance_km / 15) * 106)
    
    # Bike
    bike_time = (distance_km / 20) * 60
    bike_fuel = round((distance_km / 40) * 106)
    
    # Bus
    bus_time = duration_min * 1.4
    state_lower = state_name.lower()
    bus_corp = "State Bus"
    if "tamil nadu" in state_lower: bus_corp = "TNSTC"
    elif "karnataka" in state_lower: bus_corp = "KSRTC"
    elif "maharashtra" in state_lower: bus_corp = "MSRTC"
    elif "kerala" in state_lower: bus_corp = "KSRTC"
    elif "andhra pradesh" in state_lower: bus_corp = "APSRTC"
    elif "telangana" in state_lower: bus_corp = "TSRTC"
    
    # Walk
    walk_time = (distance_km / 5) * 60
    
    auto_fare = None
    if distance_km < 15:
        auto_fare = 30 + round(distance_km * 15)
        
    def fmt_time(m):
        m = int(m)
        if m < 60: return f"{m} mins"
        return f"{m//60} hrs {m%60} mins"

    modes = {
        "car": {"time": fmt_time(car_time), "info": f"Estimated fuel cost: ₹{car_fuel}"},
        "bike": {"time": fmt_time(bike_time), "info": f"Estimated fuel cost: ₹{bike_fuel}"},
        "bus": {"time": fmt_time(bus_time), "info": f"Operated by {bus_corp}"},
        "walk": {"time": fmt_time(walk_time), "info": "Suitable only for short distances." if distance_km > 5 else ""}
    }
    
    if auto_fare:
        modes["walk"]["info"] = modes["walk"]["info"] + f" Auto Rickshaw approx ₹{auto_fare}"
        
    return modes
