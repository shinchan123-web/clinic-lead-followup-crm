from fastapi import FastAPI
from pydantic import BaseModel
from supabase import create_client

# =========================
# FASTAPI APP
# =========================
app = FastAPI()

# =========================
# SUPABASE CONFIG
# =========================
SUPABASE_URL = "https://kpisahoctqkirxwzvgix.supabase.co"

SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtwaXNhaG9jdHFraXJ4d3p2Z2l4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNDg5OTMsImV4cCI6MjA5MzYyNDk5M30.111tL5kYLIhUGVzYJ-JmqBOW0l_Pi-SehqQepy2jbFI"

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# =========================
# MODELS
# =========================
class Lead(BaseModel):
    name: str
    phone: str


class UpdateLead(BaseModel):
    status: str
    follow_up_date: str
    notes: str

# =========================
# HOME ROUTE
# =========================
@app.get("/")
def home():
    return {"message": "Clinic CRM API Running"}

# =========================
# CREATE LEAD
# =========================
@app.post("/leads")
def add_lead(lead: Lead):
    try:
        data = {
            "name": lead.name,
            "phone": lead.phone,
            "status": "New"
        }

        response = supabase.table("leads").insert(data).execute()

        return {
            "message": "Lead added successfully",
            "data": response.data
        }

    except Exception as e:
        return {"error": str(e)}

# =========================
# GET ALL LEADS
# =========================
@app.get("/leads")
def get_leads():
    try:
        response = supabase.table("leads").select("*").execute()
        return response.data

    except Exception as e:
        return {"error": str(e)}

# =========================
# GET SINGLE LEAD
# =========================
@app.get("/leads/{id}")
def get_lead(id: int):
    try:
        response = (
            supabase
            .table("leads")
            .select("*")
            .eq("id", id)
            .execute()
        )

        return response.data

    except Exception as e:
        return {"error": str(e)}

# =========================
# UPDATE LEAD
# =========================
@app.put("/leads/{id}")
def update_lead(id: int, lead: UpdateLead):
    try:
        response = (
            supabase
            .table("leads")
            .update({
                "status": lead.status,
                "follow_up_date": lead.follow_up_date,
                "notes": lead.notes
            })
            .eq("id", id)
            .execute()
        )

        return {
            "message": "Lead updated successfully",
            "data": response.data
        }

    except Exception as e:
        return {"error": str(e)}

# =========================
# DELETE LEAD
# =========================
@app.delete("/leads/{id}")
def delete_lead(id: int):
    try:
        response = (
            supabase
            .table("leads")
            .delete()
            .eq("id", id)
            .execute()
        )

        return {
            "message": "Lead deleted successfully",
            "data": response.data
        }

    except Exception as e:
        return {"error": str(e)}