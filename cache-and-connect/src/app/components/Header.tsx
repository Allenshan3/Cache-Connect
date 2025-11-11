"use client";

import Link from "next/link";

type HeaderProps = {
    button1Title: string;
    button1Link: string;
    button2Title: string;
    button2Link: string;
}

export default function Header({button1Title, button1Link, button2Title, button2Link} : HeaderProps) {
    return (
        <header className="nav">
            <div className="container nav__bar">
                <div className="brand"><Link href='/' className="brand__link">Cache &amp; Connect</Link></div>
                <nav className="actions">
                <Link href={button1Link} className="btn btn--light">{button1Title}</Link>
                <Link href={button2Link} className="btn btn--outline">{button2Title}</Link>
                </nav>
            </div>
        </header>
    );
}