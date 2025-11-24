import Header from "./components/Header"
import Footer from "./components/Footer"
import Link from "next/link"
import Image from "next/image"
import connectMongoDB from "../../config/mongodb"
import { auth } from "@/auth";

export default async function Home() {
  connectMongoDB();

  const session = await auth();
  const authenticated = !!session;
  
  return (
    <div>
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
      <main className="hero" aria-label="Splash hero">
        <div className="flex justify-left h-screen w-full">
          <div className="flex flex-col justify-center h-screen pl-24 -mt-6">
            <Image src="/images/Background.png" alt="bg" fill style={{ objectFit: "cover" }} className="z-0"></Image>
            <h2 className="gilda-display-regular text-5xl md:text-6xl font-bold mb-4 z-10">Explore, Schedule, Meet</h2>
            <p className="gilda-display-regular text-base md:text-med max-w-2xl text-gray-200 leading-relaxed text-center z-10">Join the Athens outdoor community. Host trail meetups, join group hikes, and uncover geocache spots right from our map.</p>
            <Link href="/Unauthenticated" className="btn btn--outline w-fit mt-8 ml-70 z-10">Get Started</Link>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </div>
  );
}
