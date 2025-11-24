import { useSession } from "next-auth/react";

export default function Username() {
    const { data: session} = useSession();

    return (
        <div>
        { (!!session?.user?.name) ? <div style={{ marginTop: "5px", marginRight: "10px" }}>Welcome {session?.user?.name}!</div>
        : <></>}
        </div>
    )
}