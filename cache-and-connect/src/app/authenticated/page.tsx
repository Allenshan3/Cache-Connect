import HeaderClient from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";

export default function AuthenticatedPage() {
  return (
    <main>
      <HeaderClient button1Link="/add-event" button1Title="Add Event" button2Link="/" button2Title="Home" />
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold mb-4">Welcome</h1>
        <p className="mb-6">You can add/edit events now.</p>
        <Link href="/add-event" className="btn btn--outline">Add Event</Link>
      </div>
      <Footer />
    </main>
  );
}
