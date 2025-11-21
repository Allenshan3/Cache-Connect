'use client'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useState } from 'react'
import MapResize from './MapResize'
import L from 'leaflet'
import "leaflet/dist/leaflet.css"
import { posts } from "../data/posts"
import { geoCaches } from '../data/geo-caches'


const defaultIcon = L.icon({
  iconUrl: "/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [0, 0],
  popupAnchor: [12, 0]
});

const geoCacheIcon = L.icon({
  iconUrl: "/images/geo-cache-icon.png", 
  iconSize: [25, 41],
  iconAnchor: [0, 0],
  popupAnchor: [12, 0]
});

export default function Map() {
    const itemsList = posts.map((post) => (
        <Marker key={post.id} position={[+post.x, +post.y]} icon={defaultIcon}>
            <Popup className="flex flex-col items-center">
                <h3>{post.title}</h3>
                <p>x: {post.x}, y: {post.y}</p>
            </Popup>
        </Marker>
    ));

    const [cachesOn, setCachesOn] = useState(false);

    function handleClick() {
        setCachesOn(!cachesOn)
    }

    return (
        <div className='flex flex-col h-[80vh] gap-6'>
            <button className='geo_btn' onClick={handleClick}> GeoCaches {cachesOn ? 'off' : 'on'} </button>
                <MapContainer className="map z-0" center={[33.960, -83.377]} zoom={14} scrollWheelZoom={true}>
                    <MapResize></MapResize>
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {itemsList}
                    {cachesOn && 
                        geoCaches.map((cache) => (
                            <Marker key={cache.id} position={[+cache.x, +cache.y]} icon={geoCacheIcon}>
                                <Popup className="flex flex-col items-center">
                                    <h3>{cache.title}</h3>
                                    <p>x: {cache.x}, y: {cache.y}</p>
                                </Popup>
                            </Marker>
                        ))
                    }
                </MapContainer>
        </div>
    );
}
