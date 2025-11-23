'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";

const Map = dynamic(() => import("./Map"), { ssr: false });



export default function ItemsList({ authenticated }:{ authenticated: boolean}) {
    const [items, setItems] = useState<any[]>([]);
    const { data: session} = useSession();
    const currentUsername = session?.user?.name;


    useEffect(() => {
        fetch("/api/items")
            .then(res => res.json())
            .then(data => setItems(data));
    }, []);

    function handleDelete(id: string) {
        if (!confirm("Are you sure you want to delete this event?")) return;

        fetch(`/api/items/${id}`, { method: "DELETE",})
            .then(res => {
                if (!res.ok) throw new Error("Failed to delete");
                setItems(prev => prev.filter(item => item._id !== id));
            })
            .catch(err => console.error(err));
    }

    return (
        <div className="events-container">
            <div className="flex flex-col gap-8 mt-4">
                <div className="event-list">
                    {items.map(item => (
                        <div className="event-card" key={item._id}>
                            <div className="flex justify-between">
                                <h2>{item.title}</h2>
                                <p>{item.date}</p>
                            </div>

                            <p>{item.description}</p>

                            <div className="user-row">
                                <div className="user">{item.username} username: {currentUsername} </div>

                                {authenticated && item.username === currentUsername && (
                                /* this button does not work */
                                <button 
                                className="button delete-btn"
                                onClick={() => handleDelete(item._id)}
                                >
                                Delete
                                </button>
                                 )}
                            </div>
                        </div>
                    ))}
                </div>

                {authenticated && (
                    <Link href="/add-event" className="event-card">
                        Add Event
                    </Link>
                )}
            </div>

            <div className="map">
                <Map />
            </div>
        </div>
    );
}