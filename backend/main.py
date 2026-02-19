from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import google.cloud.firestore as firestore
import uuid

app = FastAPI()

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect to Firestore
db = firestore.Client()

# --- MODELS ---
class FreelancerProfile(BaseModel):
    name: str
    category: str  # plumber, teacher, programmer, etc.
    description: str
    phone: str
    price: float
    location: str

class Booking(BaseModel):
    freelancer_id: str
    user_name: str
    user_phone: str
    date: str
    use_app: bool  # True = booking through app = gets discount

# --- FREELANCER ENDPOINTS ---
@app.post("/freelancers")
async def create_freelancer(profile: FreelancerProfile):
    freelancer_id = str(uuid.uuid4())
    data = profile.dict()
    data["id"] = freelancer_id
    data["rating"] = 0
    data["reviews"] = 0
    db.collection("freelancers").document(freelancer_id).set(data)
    return {"message": "Profile created!", "id": freelancer_id}

@app.get("/freelancers")
async def get_all_freelancers():
    docs = db.collection("freelancers").stream()
    return [doc.to_dict() for doc in docs]

@app.get("/freelancers/search/{category}")
async def search_freelancers(category: str):
    docs = db.collection("freelancers")\
              .where("category", "==", category).stream()
    return [doc.to_dict() for doc in docs]

# --- BOOKING ENDPOINTS ---
@app.post("/bookings")
async def create_booking(booking: Booking):
    booking_id = str(uuid.uuid4())
    data = booking.dict()
    data["id"] = booking_id
    # 20% discount if booked through app
    data["discount"] = "20%" if booking.use_app else "0%"
    db.collection("bookings").document(booking_id).set(data)
    return {"message": "Booking confirmed!", "discount": data["discount"]}

@app.get("/")
async def root():
    return {"message": "FreelanceConnect API is running!"}