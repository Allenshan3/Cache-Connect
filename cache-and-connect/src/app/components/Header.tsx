'use client';
import Link from "next/link";
import { signOut } from "next-auth/react";
import Username from "./Username";
import { useSession } from "next-auth/react";
import { auth } from "../../../auth";

type HeaderProps = {
    button1Title: string;
    button1Link: string;
    button2Title: string;
    button2Link: string;
}

export default function Header({button1Title, button1Link, button2Title, button2Link} : HeaderProps) {
  
  let firstButton = null;
    if (button1Link !== "") {
        firstButton = <Link href={button1Link} className="btn btn--outline">{button1Title}</Link>
    }

    const secondButton =
    button2Link === "/Sign_Out" ? (
      <button
        className="btn btn--outline"
          onClick={async () => {
            try {
              await signOut({ redirect: false });
            } catch (e) {
              console.error('signOut failed', e);
            } finally {
              window.location.href = "/";
            }
          }}
      >
        {button2Title}
      </button>
    ) : (
      <Link href={button2Link} className="btn btn--outline">
        {button2Title}
      </Link>
    );

    return (
        <header className="nav z-50">
            <div className="container nav__bar"> 
                <div className="brand"><Link href='/' className="brand__link">Cache &amp; Connect</Link></div>
                <nav className="actions">
                  
                  {firstButton}
                  <Username></Username>
                  {secondButton}
                </nav>
            </div>
        </header>
    );
}
