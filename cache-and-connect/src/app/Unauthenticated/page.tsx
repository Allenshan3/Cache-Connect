import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from 'next/link';
import { posts } from '../data/posts';

const authenticated = true;

export default function UnauthenticatedPage(){
    return (
    <main>
        <Header button1Link="/Sign_Up" button1Title="Sign Up"
            button2Link="/Sign_In" button2Title="Sign In"></Header>
        
        <h1 className="title">Events</h1>

        <div className="events-container">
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
                    <h2>
                    {post.title}
                    </h2>
                    <p>
                    {post.content}
                    </p>
                    <div className="user-row">
                        <div className="user">
                            User  
                        </div>
                        {(authenticated) ? <button className="button">Join</button> : null} 
                    </div>
                    
                </div>
                ))}
                {(authenticated) ? <Link 
                    href={'/add-event'}
                    className="event-card"
                >
                    Add Event
                </Link> : null}

            </div>
            <div className="map">
                <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-83.417,33.92,-83.35,33.97&layer=mapnik"
                ></iframe>
            </div>
        </div>
        
        


        <Footer></Footer>
    </main>
    );
}