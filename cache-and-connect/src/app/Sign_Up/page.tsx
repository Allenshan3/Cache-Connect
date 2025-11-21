import Header from "../components/Header"
import Footer from "../components/Footer"
import SignupForm from "../components/SignupForm";
import { Sign } from "crypto";

export default function SignUp() {
    return (
        <main>
            <Header />
            <SignupForm />
            <Footer />
        </main>



        // <main>
        //     <Header button1Title="Home" button1Link="/" button2Title="Sign In" button2Link="/Sign_In"></Header>
        //     <SignupForm ></SignupForm>
        //     <Footer></Footer>
        // </main>
    );
}