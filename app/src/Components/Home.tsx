import { Link } from "react-router-dom";
import DisplayApps from "./DisplayApps";
import SAPHeader from "./Header";


export default function Home(){
    return (
        <>
            <SAPHeader />
            <DisplayApps />
        </>
    )
}