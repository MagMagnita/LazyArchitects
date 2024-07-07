import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Title } from '@ui5/webcomponents-react';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface Service {
    ID: string;
    serviceID: string;
    serviceName: string;
    serviceType: string;
    servicePlan: string;
    serviceSpace: string;
}

interface AppDetailsProps {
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

// name : string, appDetails : AppDetailsProps | null, error : string | null, loading : boolean

export default function AppDetails() {
    const { name } = useParams<{ name: string }>();
    const [appDetails, setAppDetails] = useState<AppDetailsProps | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchAppDetails = async () => {
            console.log(`Fetching details for app with name: ${name}`); 

            try {
                const response = await axios.get(`${serverUrl}/odata/v4/catalog/Apps`);
                console.log('API Response:', response.data); 

                const apps = response.data.value;
                const app = apps.find((app: AppDetailsProps) => app.name === name);

                if (app) {
                    setAppDetails(app);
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
                <h1>App Details</h1>
                <div>Loading...</div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <h1>App Details</h1>
                <div>{error}</div>
            </>
        );
    }

    if (!appDetails) {
        return (
            <>
                <h1>App Details</h1>
                <div>No details available</div>
            </>
        );
    }

    appDetails.services.map(service => (
        console.log("ServiceType: ", service.serviceType)
    ))

    return (
        <div style={{border: '2px solid #ccc' , display: "flex", flexDirection: "column", margin: "25px", padding: "25px", borderRadius: "25px", flexGrow: "1"}}>
            <div style={{display: "flex", justifyContent: "flex-start", paddingBottom: "10px"}}>
                <Title level='H3'>App Details</Title>
            </div>
            <div style={{ paddingLeft: "5px", display: "flex", flexDirection: "column", justifyContent: "flex-start"}}>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Name:</strong>{appDetails.name}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>State:</strong> {appDetails.state}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Instances:</strong> {appDetails.instances}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Package Uploaded:</strong> {appDetails.packageUpdatedAt}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Buildpack:</strong> {appDetails.buildpack}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Memory:</strong> {appDetails.memory} MB</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Disk:</strong> {appDetails.disk} MB</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>URLs:</strong> {appDetails.urls}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Service Instances:</strong></div>
                <div>
                    {appDetails.services.length > 0 ? (
                        <ul style={{ marginTop: "0px"}}>
                            {appDetails.services.map(service => (
                                <li key={service.ID} style={{ padding: "10px"}} >
                                    {service.serviceName === undefined ? 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Name:</strong>undefined</div>) : 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Name:</strong>{service.serviceName}</div>)}
                                    
                                    <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>ID:</strong> {service.ID}</div>

                                    {service.serviceType === undefined ? 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Type:</strong>undefined</div>) : 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Type:</strong>{service.serviceType}</div>)}

                                    {service.servicePlan === undefined ? 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Service Plan GUID:</strong>undefined</div>) : 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Service Plan GUID:</strong>{service.servicePlan}</div>)}
                                
                                    {service.serviceSpace === undefined ? 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Space:</strong>undefined</div>) : 
                                        (<div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Space:</strong>{service.serviceSpace}</div>)}
                                </li>
                            ))}
                        </ul>

                    ) : (
                        <span>No services bound</span>
                    )}
                </div>
            </div>
        </div>
    );
}