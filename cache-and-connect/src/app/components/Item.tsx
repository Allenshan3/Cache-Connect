import Card from "./Card";
import Link from "next/link";
import { useSession } from "next-auth/react";

interface ItemProps {
    setItems: any;
    item: {
      _id: string;
      owner: string;
      title: string;
      date: string;
      description: string;
      x: string;
      y: string;
    };
}

export default function Item({setItems, item}:ItemProps) {
    const { data: session} = useSession();
    const currentUsername = session?.user?.name;

    async function handleDelete(id: string) {
        if (!confirm("Are you sure you want to delete this event?")) return;

        try {
            const res = await fetch(`/api/items/${encodeURIComponent(String(id))}`, { method: "DELETE", credentials: 'include' });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                console.error('Delete failed', res.status, err);
                alert(err?.message || 'Failed to delete event');
                return;
            }
            setItems((prev: any[]) => prev.filter(item => String(item._id) !== String(id)));
        } catch (error) {
            console.error(error);
            alert('An error occurred deleting the event');
        }

        // fetch(`/api/items/${id}`, { method: "DELETE",})
        //     .then(res => {
        //         if (!res.ok) throw new Error("Failed to delete");
        //         setItems(prev => prev.filter(item => item._id !== id));
        //     })
        //     .catch(err => console.error(err));
    }

    return (
        <Card>
            <div className="event-card">
                <div className="flex justify-between">
                    <h2>{item.title}</h2>
                    <p>{item.date}</p>
                </div>

                <p>{item.description}</p>
                { (!!session?.user) ? 
                    <div className="user-row">
                        <Link href={`/edit-item/${item._id}`} className="button delete-btn" >✏️</Link>
                        <button className="button delete-btn"
                            onClick={() => handleDelete(String(item._id))}>
                            ❌
                        </button>
                    </div>
                : <></>}
            </div>
        </Card>
    );
}