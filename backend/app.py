import os
from flask import Flask, request, jsonify
from flask_cors import CORS

from services.geocoder import geocode_query, reverse_geocode, resolve_pincode
from services.router import get_route
from services.transport import calculate_modes

app = Flask(__name__)
CORS(app)

@app.route('/api/autocomplete', methods=['GET'])
def autocomplete():
    q = request.args.get('q', '')
    res = geocode_query(q)
    return jsonify(res)

@app.route('/api/pincode/<int:pincode>', methods=['GET'])
def pincode(pincode):
    res = resolve_pincode(pincode)
    return jsonify(res)

@app.route('/api/reverse-geocode', methods=['GET'])
def reverse_geo():
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    if not lat or not lon:
        return jsonify({"error": "Missing params"}), 400
    res = reverse_geocode(lat, lon)
    return jsonify({"name": res})

@app.route('/api/route', methods=['POST'])
def route():
    data = request.json
    from_lat = data.get('from_lat')
    from_lon = data.get('from_lon')
    to_lat = data.get('to_lat')
    to_lon = data.get('to_lon')
    from_name = data.get('from_name', 'Start')
    to_name = data.get('to_name', 'End')
    lang = data.get('language', 'en')
    
    route_data = get_route(from_lat, from_lon, to_lat, to_lon)
    if not route_data:
        return jsonify({"error": "No route found"}), 404
        
    return jsonify(route_data)

@app.route('/api/transport', methods=['GET'])
def transport_modes():
    dist = float(request.args.get('distance_km', 0))
    dur = float(request.args.get('duration_min', 0))
    state = request.args.get('state', '')
    
    modes = calculate_modes(dist, dur, state)
    return jsonify(modes)



if __name__ == '__main__':
    port = int(os.environ.get("FLASK_PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
