import { useState, useEffect } from "react";

export default function App() {
  const userRole = "admin";

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    patient_name: "",
    phone: "",
    status: "New",
    notes: "",
  });

  useEffect(() => {
    setLeads([
      {
        patient_name: "Karthika",
        phone: "9876543210",
        status: "Follow-up",
        notes: "Call tomorrow",
      },
    ]);
  }, []);

  const addLead = () => {
    if (!form.patient_name || !form.phone) {
      alert("Fill all fields");
      return;
    }

    setLeads([...leads, form]);

    setForm({
      patient_name: "",
      phone: "",
      status: "New",
      notes: "",
    });
  };

  const exportLeads = () => {
    const data = JSON.stringify(leads, null, 2);

    const blob = new Blob([data], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "leads.json";
    a.click();
  };

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <h1>Clinic Lead Follow-up CRM</h1>

      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          backgroundColor: "white",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          padding: "20px",
          width: "300px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Patient Name"
          value={form.patient_name}
          onChange={(e) =>
            setForm({ ...form, patient_name: e.target.value })
          }
          style={{
            width: "100%",
            marginBottom: "10px",
            padding: "8px",
          }}
        />

        <input
          type="text"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
          style={{
            width: "100%",
            marginBottom: "10px",
            padding: "8px",
          }}
        />

        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
          style={{
            width: "100%",
            marginBottom: "10px",
            padding: "8px",
          }}
        >
          <option>New</option>
          <option>Follow-up</option>
          <option>Consulted</option>
          <option>Converted</option>
          <option>Closed</option>
        </select>

        <textarea
          placeholder="Notes"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
          style={{
            width: "100%",
            marginBottom: "10px",
            padding: "8px",
          }}
        />

        {userRole === "admin" && (
          <button
            onClick={addLead}
            style={{
              padding: "10px",
              width: "100%",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
            }}
          >
            Add Lead
          </button>
        )}
      </div>

      <h3>Total Leads: {leads.length}</h3>

      <h3>
        Follow-up Leads:{" "}
        {leads.filter((l) => l.status === "Follow-up").length}
      </h3>

      <h3>
        Converted Leads:{" "}
        {leads.filter((l) => l.status === "Converted").length}
      </h3>

      <input
        type="text"
        placeholder="Search patient"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      <br />

      <button
        onClick={exportLeads}
        style={{
          padding: "10px",
          marginBottom: "20px",
          backgroundColor: "#2196F3",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Export Leads
      </button>

      <h2>Lead List</h2>

      {leads
        .filter((lead) =>
          lead.patient_name
            .toLowerCase()
            .includes(search.toLowerCase())
        )
        .map((lead, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              backgroundColor: "white",
              padding: "15px",
              marginBottom: "15px",
              boxShadow: "0 0 5px rgba(0,0,0,0.1)",
            }}
          >
            <p><b>Name:</b> {lead.patient_name}</p>
            <p><b>Phone:</b> {lead.phone}</p>
            <p><b>Status:</b> {lead.status}</p>
            <p><b>Notes:</b> {lead.notes}</p>

            {lead.status === "Follow-up" && (
              <p style={{ color: "red" }}>
                Reminder: Follow up this patient
              </p>
            )}
          </div>
        ))}
    </div>
  );
}