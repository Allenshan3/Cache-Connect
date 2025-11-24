"use client";

import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";
import { useSession } from "next-auth/react";
import "./AddItem.css";

export default function AddItem() {
  const router = useRouter();

  const { data: session } = useSession();

  const [data, setData] = useState({
    id: "",
    owner: session?.user?.name,
    title: "",
    date: "",
    description: "",
    x: "",
    y: ""
  });

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = {
    owner: data.owner,
    title: data.title,
    date: data.date,
    description: data.description,
    x: data.x,
    y: data.y,
  };

  try {
    const response = await fetch('../api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      const result = await response.json();
      console.log('Event saved with ID:', result.id);
      setData({
        id: '',
        owner: '',
        title: '',
        date: '',
        description: '',
        x: '',
        y: '',
      });
      router.push(`/Unauthenticated`);
    } else {
      console.error('Failed to submit event');
    }
  } catch (error) {
    console.error('Error:', error);
  }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 -translate-y-15">
      <div className="form_card">
        <h1 className="form_title">Add Event</h1>
        <form onSubmit={submit} className="form_self">
          <label className="label">Event Title:</label>
          <input
            type="text"
            name="title"
            className="input"
            value={data.title}
            onChange={change}
          />

          <label className="label">Event Start Date:</label>
          <input
            type="text"
            name="date"
            className="input"
            value={data.date}
            onChange={change}
          />

          <label className="label">X-Coordinate:</label>
          <input
            type="text"
            name="x"
            className="input"
            value={data.x}
            onChange={change}
          />

          <label className="label">Y-Coordinate:</label>
          <input
            type="text"
            name="y"
            className="input"
            value={data.y}
            onChange={change}
          />

          <label className="label">Description:</label>
          <textarea
            name="description"
            className="input"
            value={data.description}
            onChange={change}
          />

          <div className="buttons">
            <button className="form_btn" type="button" onClick={() => setData({id: "", owner: "", title: "", date: "", description: "", x: "", y: ""})}>
              Cancel
            </button>
            <button className="form_btn" type="submit">
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
