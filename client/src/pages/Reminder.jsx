import { useEffect, useState } from "react";
import api from "../services/api";

function Reminder() {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    loadReminders();

    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  const loadReminders = async () => {
    const res = await api.get("/reminders");
    setReminders(res.data);
  };

  const addReminder = async () => {
    await api.post("/reminders", {
      title,
      reminderTime: time,
    });

    setTitle("");
    setTime("");

    loadReminders();
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      reminders.forEach((r) => {
        const reminderTime = new Date(r.reminderTime);

        if (
          reminderTime.getHours() === now.getHours() &&
          reminderTime.getMinutes() === now.getMinutes()
        ) {
          if (Notification.permission === "granted") {
            new Notification("🏋️ Workout Reminder", {
              body: r.title,
            });
          }
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [reminders]);

  const removeReminder = async (id) => {
    await api.delete(`/reminders/${id}`);
    loadReminders();
  };

  return (
    <div className="container mt-4">

      <h2>🔔 Workout Reminder</h2>

      <div className="card p-4 shadow">

        <input
          className="form-control mb-3"
          placeholder="Workout Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="datetime-local"
          className="form-control mb-3"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={addReminder}
        >
          Save Reminder
        </button>

      </div>

      <div className="mt-4">

        {reminders.map((r) => (

          <div
            className="card p-3 mb-2"
            key={r._id}
          >
            <h5>{r.title}</h5>

            <p>
              {new Date(r.reminderTime).toLocaleString()}
            </p>

            <button
              className="btn btn-danger"
              onClick={() => removeReminder(r._id)}
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Reminder;