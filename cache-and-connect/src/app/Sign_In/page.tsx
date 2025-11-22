import Header from "../components/Header"
import Footer from "../components/Footer"
import LoginForm from "../components/LoginForm";

export default function SignIn() {
    return (
        <main>
            <Header button1Title="Home" button1Link="/" button2Title="Sign Up" button2Link="/Sign_Up"></Header>
            <LoginForm></LoginForm>
            <Footer></Footer>
        </main>
    );
}
