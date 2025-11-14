import Header from "../components/Header";
import Footer from "../components/Footer";
import AddItem from "../components/AddItem";

export default function AddEventPage() {
  return (
    <main>
      <Header
        button1Link="/"
        button1Title="Home"
        button2Link="/Sign_In"
        button2Title="Sign In"
      />
      <AddItem />
      <Footer />
    </main>
  );
}
