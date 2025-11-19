import Button from "./button";
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const goToForm = () => {
    navigate("/rsvp");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-blue-700 to-blue-500 text-white flex flex-col items-center justify-center px-4 py-10">
      <div id="homepage" className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-xl max-w-xl text-center">
        <h1 className="text-4xl font-bold mb-4">🎓 Graduation Party</h1>
        <p className="text-lg mb-2">You're invited to celebrate John and Lavender's graduation</p>

        <div className="text-left mt-6 mb-8">
          <p><strong>Date:</strong> 29 November, 2025</p>
          <p><strong>Time:</strong> 1:00 PM</p>
          <p><strong>Venue:</strong> Utawala, Embakasi</p>
        </div>

        <Button text="RSVP Now" onClick={goToForm} />
      </div>
    </div>
  );
}