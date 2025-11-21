"use client";

import Link from "next/link";

// type HeaderProps = {
//     button1Title: string;
//     button1Link: string;
//     button2Title: string;
//     button2Link: string;
// }

export default function HeaderClient({ button1Title = "Sign Up", button1Link = "/Sign_Up", button2Title = "Sign In", button2Link = "/Sign_In" }) {

    // let firstButton = null;
    // if (button1Link !== "") {
    //     firstButton = <Link href={button1Link} className="btn btn--outline">{button1Title}</Link>
    // }

  return (
    <header className="nav z-50">
      <div className="container nav__bar">
        <div className="brand"><Link href='/' className="brand__link">Cache &amp; Connect</Link></div>
        <nav className="actions">
          <Link href={button1Link} className="btn btn--outline mr-4">{button1Title}</Link>
          <Link href={button2Link} className="btn btn--outline">{button2Title}</Link>
        </nav>
      </div>
    </header>
  );
}
