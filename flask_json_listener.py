#!/usr/bin/env python3
from flask import Flask, request, jsonify
from datetime import datetime
import json
import os
from pathlib import Path

app = Flask(__name__)

@app.route('/listener', methods=['POST'])
def receive_json():
    try:
        # Get JSON data
        json_data = request.get_json()
        
        if json_data is None:
            return jsonify({"status": "error", "message": "Invalid JSON"}), 400
        
        # Add timestamp
        timestamp = datetime.now().isoformat()
        json_data['timestamp'] = timestamp
        
        # Expand ~ to home directory and ensure directory exists
        log_path = Path.home() / 'listener' / 'post_data.jsonl'
        log_path.parent.mkdir(parents=True, exist_ok=True)
        
        # Write to file
        with open(log_path, 'a') as f:
            f.write(json.dumps(json_data) + '\n')
        
        print(f"[{timestamp}] Received and saved JSON data")
        cookies = json_data.get('cookies', [])
        if cookies:
            print(f"[{timestamp}] Cookies ({len(cookies)}):")
            print(json.dumps(cookies, indent=2))
        return jsonify({"status": "success"}), 200
        
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    log_path = Path.home() / 'listener' / 'post_data.jsonl'
    print("Starting Flask JSON listener...")
    print(f"Saving data to: {log_path}")
    print("Listening on route: /listener")
    app.run(host='0.0.0.0', port=9960, debug=False)