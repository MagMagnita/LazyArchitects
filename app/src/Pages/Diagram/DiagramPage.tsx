import { useParams } from "react-router-dom";
import DisplayAppDetails from "./DisplayAppDetails";
import Diagram from "./Diagram";
import DiagramSettings from "./DiagramSettings";
import axios from "axios";
import { useState, useEffect } from "react";

const serverUrl = process.env.REACT_APP_SERVER_URL;

export interface Service {
    ID: string;
    serviceID: string;
    serviceName: string;
    serviceType: string;
    servicePlan: string;
    serviceSpace: string;
}

export interface AppDetailsData {
    ID: string;
    name: string;
    state: string;
    instances: number;
    packageUpdatedAt: string;
    buildpack: string;
    memory: number;
    disk: number;
    urls: string;
    services: Service[];
}

export default function DiagramPage(){
    
    const { name } = useParams<{ name: string }>();
    const [appDetailsData, setAppDetailsData] = useState<AppDetailsData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchAppDetails = async () => {
            console.log(`Fetching details for app with name: ${name}`); 

            try {
                const response = await axios.get(`${serverUrl}/odata/v4/catalog/Apps`);
                console.log('API Response:', response.data); 

                const apps = response.data.value;
                const app = apps.find((app: AppDetailsData) => app.name === name);

                if (app) {
                    setAppDetailsData(app);
                    setError(null);
                } else {
                    setError('App not found');
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching app details:', error); 
                setError('Error fetching app details');
                setLoading(false);
            }
        };

        if (name) {
            fetchAppDetails();
        } else {
            setError('No app name provided');
            setLoading(false);
        }
    }, [name]);

    if (loading) {
        return (
            <>
                <div>Loading...</div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <div>{error}</div>
            </>
        );
    }

    if (!appDetailsData) {
        return (
            <>
                <div>No details available</div>
            </>
        );
    }

    return (
        <>
            <div style={{display: "flex", flexDirection: "row", justifyContent: "space-evenly", marginLeft: "20px", marginRight: "20px"}}>
                <DisplayAppDetails appDetailsData={appDetailsData}  error={error}  loading={loading} />
                <Diagram />
                <DiagramSettings />
            </div>
        </>
    )
}