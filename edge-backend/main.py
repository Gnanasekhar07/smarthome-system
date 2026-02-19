from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Store latest sensor data
latest_data = {}

class SensorData(BaseModel):
    temperature: float
    humidity: float
    heatIndex: float
    status: str

@app.post("/sensor-data")
def receive_data(data: SensorData):
    global latest_data
    latest_data = {
        "temperature": data.temperature,
        "humidity": data.humidity,
        "heatIndex": data.heatIndex,
        "status": data.status,
        "timestamp": datetime.now()
    }
    return {"message": "Data received successfully"}

@app.get("/sensor-data/latest")
def get_latest():
    return latest_data