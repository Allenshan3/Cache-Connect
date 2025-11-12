import Header from "./components/Header"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <div>
      <Header button1Link="/Unauthenticated" button1Title="Get Started" 
        button2Link="/Sign_In" button2Title="Sign In"></Header>
      <main className="hero" aria-label="Splash hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="flex flex-col justify-center h-screen pl-24 text-left">
            <h2 className="gilda-display-regular text-5xl md:text-6xl font-bold mb-4">Explore, Schedule, Meet</h2>
            <p className="gilda-display-regular text-base md:text-med max-w-2xl text-gray-200 leading-relaxed text-center">Join the Athens outdoor community. Host trail meetups, join group hikes, and uncover geocache spots right from our map.</p>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </div>
  );
}
