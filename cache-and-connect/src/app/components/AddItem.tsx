"use client";

import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";
import { useSession } from "next-auth/react";
import { posts } from "../data/posts";
import "./AddItem.css";

export default function AddItem() {
  const router = useRouter();

  const { data: session } = useSession();

  const [data, setData] = useState({
    id: "",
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
    title: data.title,
    date: data.date,
    description: data.description,
    x: data.x,
    y: data.y,
    // username: "placeholder"
    username: session?.user?.name || "anonymous"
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

        <label>X-Coordinate:</label>
        <input
          type="text"
          name="x"
          value={data.x}
          onChange={change}
        />

        <label>Y-Coordinate:</label>
        <input
          type="text"
          name="y"
          value={data.y}
          onChange={change}
        />

        <label>Description:</label>
        <textarea
          name="description"
          value={data.description}
          onChange={change}
        />

        <div className="buttons">
          <button type="button" onClick={() => setData({id: "", title: "", date: "", description: "", x: "", y: ""})}>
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
