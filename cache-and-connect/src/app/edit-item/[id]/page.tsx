import Header from "../../components/Header";
import Footer from "../../components/Footer";
import AddItem from "../../components/AddItem";
import { useParams } from "next/navigation";

export default function AddEventPage() {
    const params = useParams();
    const id = params?.id as string;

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