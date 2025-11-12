import Header from "../components/Header"
import Footer from "../components/Footer"
import Link from "next/link"

export default function SignUp() {
    return (
        <main>
            <Header button1Title="Home" button1Link="/" button2Title="Sign In" button2Link="/Sign_In"></Header>
            <div className="min-h-screen flex items-center justify-center bg-gray-100 -translate-y-15">
                <div className="form_card">
                    <h1 className="form_title">Sign Up</h1>
                    <form className="form_self">
                        <p>
                            <label className="label">
                                Create Username
                                <input type="text" 
                                className="input" 
                                placeholder="name@email.com" required/>
                            </label>
                        </p>
                        <p>
                            <label className="label">
                                Create Password
                                <input type="text" 
                                className="input" 
                                placeholder="*******" required />
                            </label>
                        </p>
                        <button type="submit" className="form_btn ">Sign Up</button>
                    </form>
                    <p className="light_paragraph"> Don't have an account? <Link href="/Sign_Up" className="link_paragraph">Sign Up!</Link></p>
                </div>
            </div>
            <Footer></Footer>
        </main>
    );
}