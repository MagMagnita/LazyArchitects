import React, { useState, useEffect } from "react";
import axios from 'axios';
import { List, StandardListItem } from '@ui5/webcomponents-react';

const server_url = process.env.SERVER_URL;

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


    useEffect(() => {
        const fetchApps = async () => {
            try{
                const response = await axios.get('http://localhost:4004/odata/v4/cf/Apps');
                setApps(response.data.value);
            } catch(error) {
                setError('Error fetching apps')
            }
        }
        fetchApps();
    }, []);

    return(
        <>
            <h1>Apps</h1>
            {error && <div>{error}</div>}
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