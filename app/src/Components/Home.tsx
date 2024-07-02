import { Link } from "react-router-dom";


export default function Home(){
    return (
        <>
            <h1>Home</h1>
                <ul>
                    <li><Link to="/Apps"> Display Apps</Link></li>
                    <li><Link to="/Services"> Display Services</Link></li>
                    <li><Link to="/ServiceBindings"> Display Service Bindings</Link></li>
                    <li><Link to="/ServiceInstances"> Display Service Instances</Link></li>
                </ul>
        </>
    )
}