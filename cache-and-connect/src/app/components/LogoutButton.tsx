"use client";

import { useRouter } from "next/navigation";
import { doLogout } from "../action/index";

export function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await doLogout();     
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-800 hover:bg-red-900 text-white rounded-md px-3 py-2"
    >
      Logout
    </button>
  );
}
