import Header from "../components/Header"
import Footer from "../components/Footer"
import Link from "next/link"

export default function SignIn() {
    return (
        <main>
            <Header button1Title="Home" button1Link="/" button2Title="Sign Up" button2Link="/Sign_Up"></Header>
            <div className="min-h-screen flex items-center justify-center bg-gray-100 -translate-y-15">
                <div className="form_card">
                    <h1 className="form_title">Sign In</h1>
                    <form className="form_self">
                        <p>
                            <label className="label">
                                Username
                                <input type="text" 
                                className="input" 
                                placeholder="name@email.com" required/>
                            </label>
                        </p>
                        <p>
                            <label className="label">
                                Password
                                <input type="text" 
                                className="input" 
                                placeholder="*******" required />
                            </label>
                        </p>
                        <button type="submit" className="form_btn ">Sign In</button>
                    </form>
                    <p className="light_paragraph"> Don&apos;t have an account? <Link href="/Sign_Up" className="link_paragraph">Sign Up!</Link></p>
                </div>
            </div>
            <Footer></Footer>
        </main>
    );
}
