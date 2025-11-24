import Header from "../components/Header";
import Footer from "../components/Footer";
import AddItem from "../components/AddItem";

export default function AddEventPage() {
  return (
    <main>
      <Header
        button1Link=""
        button1Title=""
        button2Link="/Unauthenticated"
        button2Title="Back"
      />
      <AddItem />
      <Footer />
    </main>
  );
}
