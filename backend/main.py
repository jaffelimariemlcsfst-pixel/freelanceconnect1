from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import google.cloud.firestore as firestore
import uuid

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

db = firestore.Client(project="project0001-486915")

# --- MODELS ---
class FreelancerProfile(BaseModel):
    name: str
    category: str
    description: str
    phone: str
    price: float
    location: str
    email: Optional[str] = ""
    password: Optional[str] = ""

class Booking(BaseModel):
    freelancer_id: str
    user_name: str
    user_phone: str
    date: str
    use_app: bool

class RatingRequest(BaseModel):
    rating: float

class UserProfile(BaseModel):
    name: str
    email: str
    password: str
    role: str = "user"

class LoginRequest(BaseModel):
    email: str
    password: str

# --- FREELANCER ENDPOINTS ---

@app.get("/")
async def root():
    return {"message": "FreelanceConnect API is running!"}

@app.post("/freelancers")
async def create_freelancer(profile: FreelancerProfile):
    freelancer_id = str(uuid.uuid4())
    data = profile.dict()
    data["id"] = freelancer_id
    data["rating"] = 0.0
    data["reviews"] = 0
    data["role"] = "freelancer"
    data["available"] = True
    data["bookings"] = []
    db.collection("freelancers").document(freelancer_id).set(data)
    return {"message": "Freelancer created!", "id": freelancer_id}

@app.get("/freelancers")
async def get_freelancers():
    docs = db.collection("freelancers").stream()
    return [doc.to_dict() for doc in docs]

@app.get("/freelancers/search/{category}")
async def search_freelancers(category: str):
    docs = db.collection("freelancers").where("category", "==", category).stream()
    return [doc.to_dict() for doc in docs]

@app.get("/freelancers/{freelancer_id}")
async def get_freelancer(freelancer_id: str):
    doc = db.collection("freelancers").document(freelancer_id).get()
    if not doc.exists:
        raise HTTPException(status_code=404, detail="Freelancer not found")
    return doc.to_dict()

@app.post("/freelancers/{freelancer_id}/rate")
async def rate_freelancer(freelancer_id: str, request: RatingRequest):
    doc_ref = db.collection("freelancers").document(freelancer_id)
    doc = doc_ref.get()
    if not doc.exists:
        raise HTTPException(status_code=404, detail="Freelancer not found")
    data = doc.to_dict()
    old_rating = data.get("rating", 0)
    old_reviews = data.get("reviews", 0)
    new_reviews = old_reviews + 1
    new_rating = ((old_rating * old_reviews) + request.rating) / new_reviews
    doc_ref.update({"rating": round(new_rating, 1), "reviews": new_reviews})
    return {"message": "Rating updated", "new_rating": round(new_rating, 1)}

# --- BOOKING ENDPOINTS ---

@app.post("/bookings")
async def create_booking(booking: Booking):
    booking_id = str(uuid.uuid4())
    data = booking.dict()
    data["id"] = booking_id
    data["status"] = "pending"
    if booking.use_app:
        freelancer_doc = db.collection("freelancers").document(booking.freelancer_id).get()
        if freelancer_doc.exists:
            price = freelancer_doc.to_dict().get("price", 0)
            data["final_price"] = price * 0.8
            data["discount"] = price * 0.2
    db.collection("bookings").document(booking_id).set(data)
    return {"message": "Booking created!", "id": booking_id, "data": data}

# --- USER ENDPOINTS ---

@app.post("/users/register")
async def register_user(user: UserProfile):
    docs = db.collection("users").where("email", "==", user.email).stream()
    if any(True for _ in docs):
        raise HTTPException(status_code=400, detail="Email already exists")
    user_id = str(uuid.uuid4())
    data = user.dict()
    data["id"] = user_id
    data["bookings"] = []
    db.collection("users").document(user_id).set(data)
    return {"message": "Account created!", "id": user_id, "role": user.role}

@app.post("/login")
async def login(request: LoginRequest):
    # Check freelancers
    docs = db.collection("freelancers").where("email", "==", request.email).stream()
    for doc in docs:
        data = doc.to_dict()
        if data.get("password") == request.password:
            return data
    # Check users
    docs = db.collection("users").where("email", "==", request.email).stream()
    for doc in docs:
        data = doc.to_dict()
        if data.get("password") == request.password:
            return data
    raise HTTPException(status_code=401, detail="Invalid email or password")

@app.get("/users/{user_id}")
async def get_user(user_id: str):
    doc = db.collection("users").document(user_id).get()
    if not doc.exists:
        raise HTTPException(status_code=404, detail="User not found")
    return doc.to_dict()
@app.get("/bookings/freelancer/{freelancer_id}")
async def get_freelancer_bookings(freelancer_id: str):
    docs = db.collection("bookings").where("freelancer_id", "==", freelancer_id).stream()
    return [doc.to_dict() for doc in docs]
