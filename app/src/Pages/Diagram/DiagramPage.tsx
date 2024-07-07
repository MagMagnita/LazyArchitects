import AppDetails from "./AppDetails";
import Diagram from "./Diagram";
import DiagramSettings from "./DiagramSettings";


export default function DiagramPage(){
    return (
        <>
            <div style={{display: "flex", flexDirection: "row", justifyContent: "space-evenly", marginLeft: "20px", marginRight: "20px"}}>
                <AppDetails />
                <Diagram />
                <DiagramSettings />
            </div>
        </>
    )
}