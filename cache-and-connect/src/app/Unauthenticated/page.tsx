'use client'

import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from 'next/link';
import { posts } from '../data/posts';
import dynamic from "next/dynamic"

const Map = dynamic(() => import("../components/Map"), { ssr:false })

const authenticated = false; 

export default function UnauthenticatedPage(){
    return (
    <main>
        {authenticated ? <Header button1Link="" button1Title=""
        button2Link="/Sign_Out" button2Title="Sign Out"></Header> : <Header button1Link="/Sign_Up" button1Title="Sign Up"
        button2Link="/Sign_In" button2Title="Sign In"></Header>} 
        
        <h1 className="title">Events</h1>

        <div className="events-container">
            <div className="flex flex-col gap-8">
                <div className="event-list">
                    {posts.map((post) => (
                    /* <Link
                        key={post.id}
                        href={`/posts/${post.id}`} 
                        className="event-card"
                    > */
                    <div 
                        className="event-card"
                        key={post.id}
                    >
                        <div className="flex justify-between">
                            <h2>{post.title}</h2>
                            <p>{post.date}</p>
                        </div>
                        <p>
                        {post.description}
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