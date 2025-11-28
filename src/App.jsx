import React, { useState } from "react";

export default function App() {
  const events = [
    { id: 1, name: "Music Concert", date: "2025-01-12" },
    { id: 2, name: "Science Exibhition", date: "2025-03-05" },
    { id: 3, name: "Global warming survey", date: "2025-04-22" }
  ];

  const [open, setOpen] = useState(false);

  return (
    <div>
      <nav className="w-full bg-blue-600 text-white p-6 text-3xl font-extrabold">
        <button onClick={() => setOpen(true)} className="text-white">
          Event Card
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white p-10 rounded-2xl shadow-2xl w-[550px]">
            <h1 className="text-4xl font-bold mb-10 text-center">Event List</h1>

            {events.map(e => (
              <div
                key={e.id}
                className="mb-6 p-6 border rounded-xl text-2xl flex justify-between items-center"
              >
                <span className="font-bold">{e.name}</span>
                <span className="text-gray-600">{e.date}</span>
              </div>
            ))}

            <button
              onClick={() => setOpen(false)}
              className="mt-10 px-6 py-3 bg-gray-300 rounded-xl text-2xl w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
