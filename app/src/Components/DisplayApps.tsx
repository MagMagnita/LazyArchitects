import React, { useState, useEffect } from "react";
import axios from 'axios';
import { List, StandardListItem } from '@ui5/webcomponents-react';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface App {
    name: string;
    state: string;
    instances: number;
    memory: number;
    disk: number;
    urls: string;
}

export default function DisplayApps(){

    const [apps, setApps] = useState<App[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);


    useEffect(() => {
        const fetchApps = async () => {
            try{
                const response = await axios.get(`${serverUrl}/odata/v4/cf/Apps`);
                setApps(response.data.value);
                setLoading(false)
            } catch(error) {
                setError('Error fetching apps')
                setLoading(false)
            }
        }
        fetchApps();
    }, []);

    if (loading) {
        return (
            <>
                <h1>Apps</h1>
                <div>Loading...</div>
            </>
        )
    }

    if (error) {
        return (
            <>
                <h1>Apps</h1>
                <div>{error}</div>
            </>
        )
    }
    return(
        <>
            <h1>Apps</h1>
            <List>
                {apps.map((app, index) => (
                    <StandardListItem key={index} style={{minHeight: "180px", padding: "10px", borderBottom: '2px solid #ccc', borderTop: index === 0 ? '2px solid #ccc' : 'none'}}>
                        <div style={{display: "flex", flexDirection: "column", textAlign: "left"}}>
                        <div style={{padding: "3px"}}><strong>Name:</strong> {app.name}</div>
                        <div style={{padding: "3px"}}><strong>State:</strong> {app.state}</div>
                        <div style={{padding: "3px"}}><strong>Instances:</strong> {app.instances}</div>
                        <div style={{padding: "3px"}}><strong>Memory:</strong> {app.memory} MB</div>
                        <div style={{padding: "3px"}}><strong>Disk:</strong> {app.disk} MB</div>
                        <div style={{padding: "3px"}}><strong>URLs:</strong> {app.urls}</div>
                        </div>
                    </StandardListItem>
                ))}
            </List>
        </>
    )
}