import { useState } from "react";

export default function RSVPForm() {
  const [message, setMessage] = useState("");

  const SCRIPT_URL = "https://docs.google.com/spreadsheets/d/1TWFLY54ModQKB0qi2ruM7H7x5te6alSsU6szNYxTN8c/edit?usp=sharing";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Submitting...");

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        body: new FormData(e.target),
      });

      setMessage("RSVP submitted! Thank you 🎉");
      e.target.reset();
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <form
        id="form"
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">RSVP Form</h2>
        
        <label className="block mb-3">
          <span className="font-semibold">Full Name</span>
          <input
            type="text"
            name="name"
            required
            className="w-full p-2 mt-1 border rounded-lg"
          />
        </label>
        <br />
        <label className="block mb-3">
          <span className="font-semibold">Phone Number</span>
          <input
            type="text"
            name="phone"
            className="w-full p-2 mt-1 border rounded-lg"
          />
        </label>
        <br />
        <label className="block mb-3">
          <span className="font-semibold">RSVP</span>
          <select
            name="attending"
            required
            className="w-full p-2 mt-1 border rounded-lg"
          >
            <option value="">-- Choose --</option>
            <option value="Yes">Yes 🎉</option>
            <option value="No">No</option>
            <option value="Maybe">Maybe</option>
          </select>
        </label>
        <br />
        <label className="block mb-3">
          <span className="font-semibold">Number of Guests</span>
          <input
            type="number"
            name="guests"
            className="w-full p-2 mt-1 border rounded-lg"
          />
        </label>
        <br />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-all"
        >
          Submit RSVP
        </button>

        {message && (
          <p className="text-center mt-4 font-medium text-gray-700">
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
