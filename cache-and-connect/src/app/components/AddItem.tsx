"use client";

import { useRouter } from "next/navigation";
import { useState, ChangeEvent, FormEvent } from "react";
import { posts } from "../data/posts";
import "./AddItem.css";

export default function AddItem() {
  const router = useRouter();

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

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newPost = { ...data, id: (posts.length + 1).toString() };
    posts.push(newPost);
    
    setData({
      id: "",
      title: "",
      date: "",
      description: "",
      x: "",
      y: "",
    });
    router.push(`/Unauthenticated`);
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
