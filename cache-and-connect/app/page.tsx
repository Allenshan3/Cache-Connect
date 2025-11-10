import Header from "./Components/Header"
import Footer from "./Components/Footer"

export default function Home() {
  return (
    <div>
      <Header button1Link="/Unauthenticated" button1Title="Get Started" 
        button2Link="/Sign_In" button2Title="Sign In"></Header>
      <main className="hero" aria-label="Splash hero">
      <div className="hero__bg" aria-hidden="true"></div>
      <div className="hero__overlay" aria-hidden="true"></div>
      </main>
      <Footer></Footer>
    </div>
  );
}
