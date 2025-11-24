export const dynamic = "force-dynamic";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { auth } from "@/auth";
import ItemsList from "../components/PageComponent";

export default async function UnauthenticatedPage() {
    const session = await auth();
    const authenticated = !!session;

    return (
        <main>
            {authenticated ? (
                <Header
                    button1Link=""
                    button1Title=""
                    button2Link="/Sign_Out"
                    button2Title="Sign Out"
                />
            ) : (
                <Header
                    button1Link="/Sign_Up"
                    button1Title="Sign Up"
                    button2Link="/Sign_In"
                    button2Title="Sign In"
                />
            )}

            <h1 className="title">Events</h1>

            <ItemsList authenticated={authenticated} />

            <Footer />
        </main>
    );
}