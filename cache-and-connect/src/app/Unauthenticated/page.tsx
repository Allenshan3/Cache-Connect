'use client'

import HeaderClient from "../components/Header";
import Footer from "../components/Footer";
import Link from 'next/link';
import dynamic from "next/dynamic"
import { useEffect, useState } from "react";

const Map = dynamic(() => import("../components/Map"), { ssr:false })

const authenticated = false; 

export default function UnauthenticatedPage(){
    const [items, setItems] = useState<any[]>([]);

    useEffect(() => {
    fetch("/api/items")
        .then(res => res.json())
        .then(data => setItems(data));
    }, []);

    return (

    <main>
                {authenticated ? (
                    <HeaderClient button1Link="" button1Title="" button2Link="/Sign_Out" button2Title="Sign Out" />
                ) : (
                    <HeaderClient button1Link="/Sign_Up" button1Title="Sign Up" button2Link="/Sign_In" button2Title="Sign In" />
                )}
        
        <h1 className="title">Events</h1>

        <div className="events-container">
            <div className="flex flex-col gap-8 mt-4">
                <div className="event-list">
                    {items.map((item) => (
                    /* <Link
                        key={post.id}
                        href={`/posts/${post.id}`} 
                        className="event-card"
                    > */
                    <div 
                        className="event-card"
                        key={item._id}
                    >   
                        <div className="flex justify-between">
                            <h2>{item.title}</h2>
                            <p>{item.date}</p>
                        </div>
                        <p>
                        {item.description}
                        </p>
                        <div className="user-row">
                            <div className="user">
                                User  
                            </div>
                            {(authenticated) ? <button className="button">Join</button> : null} 
                        </div>
                        
                    </div>
                    ))}     
                </div>
                {(authenticated) ? <Link href={'/add-event'} className="event-card">Add Event</Link> : null}
            </div>
            <div className="map">
                <Map></Map>
            </div>
        </div>

        <Footer></Footer>
    </main>
    );
}