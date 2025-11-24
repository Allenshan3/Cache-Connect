'use client';
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useParams } from "next/navigation";

export default function AddEventPage() {
    const params = useParams();
    const id = params?.id as string;

    const [item, setItem] = useState ({
    owner: "",
    title: "",
    date: "",
    description: "",
    x: "",
    y: ""
    });

    const router = useRouter();

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const response = await fetch(`/api/items/${id}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const itemData = data.item; 
        setItem({
            owner: itemData.owner || 0,
            title: itemData.title || '',
            date: itemData.date || '',
            description: itemData.description || '',
            x: itemData.x || '',
            y: itemData.y || ''
          });
        } catch (error) {
          console.error('Error from UpdateItemInfo:', error);
        }
    };

    if (id) {
      fetchItem();
    }
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setItem((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const response = await fetch(`/api/items/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(item),
        });
  
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
  
        router.push(`/Unauthenticated`);
      } catch (error) {
        console.log('Error in UpdateItemInfo!', error);
      }
    };

  return (
    <main>
      <Header
        button1Link=""
        button1Title=""
        button2Link="/Unauthenticated"
        button2Title="Back"
      />
      <div className="min-h-screen flex items-center justify-center bg-gray-100 -translate-y-15">
        <div className="form_card">
          <h1 className="form_title">Edit Item</h1>
            <form onSubmit={handleSubmit} className="form_self">
            <label className="label">Event Title:</label>
            <input
              type="text"
              name="title"
              className="input"
              value={item.title}
              onChange={handleChange}
            />

            <label className="label">Event Start Date:</label>
            <input
              type="text"
              name="date"
              className="input"
              value={item.date}
              onChange={handleChange}
            />

            <label className="label">X-Coordinate:</label>
            <input
              type="text"
              name="x"
              className="input"
              value={item.x}
              onChange={handleChange}
            />

            <label className="label">Y-Coordinate:</label>
            <input
              type="text"
              name="y"
              className="input"
              value={item.y}
              onChange={handleChange}
            />

            <label className="label">Description:</label>
            <textarea
              name="description"
              className="input"
              value={item.description}
              onChange={handleChange}
            />

            <div className="buttons flex">
              <button className="form_btn" type="button" onClick={() => setItem({ owner: "", title: "", date: "", description: "", x: "", y: ""})}>
                Cancel
              </button>
              <button className="form_btn" type="submit">
                Update
              </button>
            </div>
        </form>
        </div>
      </div>
      <Footer />
    </main>
  );
}