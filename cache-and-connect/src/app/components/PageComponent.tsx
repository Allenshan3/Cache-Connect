'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import Item from "./Item"
import dynamic from "next/dynamic";

const Map = dynamic(() => import("./Map"), { ssr: false });



export default function ItemsList({ authenticated }:{ authenticated: boolean}) {
    const [items, setItems] = useState<any[]>([]);

    useEffect(() => {
        fetch("/api/items")
            .then(res => res.json())
            .then(data => setItems(data));
    }, []);

    return (
        <div className="events-container">
            <div className="flex flex-col gap-8 mt-4">
                <div className="event-list">
                    {items.map(item => (
                        <Item key={item._id} setItems={setItems} item={item}></Item>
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