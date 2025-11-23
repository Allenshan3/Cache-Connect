'use client';
import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

type EditType = {
    id : string
}

export default function EditItem( {id} : EditType ) {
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
    setItem(prev => ({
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
    <div className="max-w-lg mx-auto mt-10 px-4">
      <h2 className="text-lg font-semibold mt-2">Edit Item</h2>
        <form onSubmit={handleSubmit} className="space-y-4  p-4 rounded">
         <input
        name="title"
        type="text"
        value={item.title}
        onChange={handleChange}
        placeholder="Title"
        required
        className="w-full p-2 border rounded"
        />
        <textarea
        name="description"
        value={item.description}
        onChange={handleChange}
        placeholder="Description"
        required
        className="w-full p-2 border rounded"
        />
        <button
        type="submit"
        className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-600"
       > Update Item
       </button>
    </form>
    </div>
  );
}