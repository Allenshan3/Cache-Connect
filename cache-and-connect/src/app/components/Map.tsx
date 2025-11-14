'use client'
import { MapContainer, TileLayer, useMap, Marker, Popup } from 'react-leaflet'
import MapResize from './MapResize'
import L from 'leaflet'
import "leaflet/dist/leaflet.css"
import { posts } from "../data/posts"

const defaultIcon = L.icon({
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  iconSize: [35, 35],
  iconAnchor: [0, 0],
  popupAnchor: [12, 0]
});

const itemsList = posts.map((post) => (
    <Marker key={post.id} position={[+post.x, +post.y]} icon={defaultIcon}>
        <Popup className="flex flex-col items-center">
            <h3>{post.title}</h3>
            <p>x: {post.x}, y: {post.y}</p>
        </Popup>
    </Marker>
));

export default function Map() {
    return (
        <MapContainer className="map z-0" center={[33.960, -83.377]} zoom={14} scrollWheelZoom={true}>
            <MapResize></MapResize>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {itemsList}
        </MapContainer>
    );
}