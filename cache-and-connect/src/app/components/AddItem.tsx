"use client";

import { useState } from "react";
import "./AddItem.css";

export default function AddItem() {
  const [data, setData] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  });

  const change = (e: any) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submit = (e: any) => {
    e.preventDefault();
    console.log("Form submitted:", data);
    
    setData({
      title: "",
      date: "",
      location: "",
      description: "",
    });
  };

  return (
    <div className="form-box">
      <h1>Add Event</h1>
      <form onSubmit={submit}>
        <label>Event Title:</label>
        <input
          type="text"
          name="title"
          value={data.title}
          onChange={change}
        />

        <label>Event Start Date:</label>
        <input
          type="text"
          name="date"
          value={data.date}
          onChange={change}
        />

        <label>Location:</label>
        <input
          type="text"
          name="location"
          value={data.location}
          onChange={change}
        />

        <label>Description:</label>
        <textarea
          name="description"
          value={data.description}
          onChange={change}
        />

        <div className="buttons">
          <button type="button" onClick={() => setData({ title: "", date: "", location: "", description: "" })}>
            Cancel
          </button>
          <button type="submit">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}
