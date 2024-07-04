import React, { useState, useEffect } from "react";
import axios from 'axios';
import { List, StandardListItem } from '@ui5/webcomponents-react';
import { Link } from 'react-router-dom';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface App {
    name: string;
}

export default function DisplayApps() {
    const [apps, setApps] = useState<App[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const response = await axios.get(`${serverUrl}/odata/v4/catalog/Apps`);
                setApps(response.data.value);
                setLoading(false);
            } catch (error) {
                setError('Error fetching apps');
                setLoading(false);
            }
        };
        fetchApps();
    }, []);

    if (loading) {
        return (
            <>
                <h1>Apps</h1>
                <div>Loading...</div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <h1>Apps</h1>
                <div>{error}</div>
            </>
        );
    }

    return (
        <>
            <h1>Apps</h1>
            <List>
                {apps.map((app, index) => (
                    <StandardListItem key={index} style={{ minHeight: "60px", padding: "10px", borderBottom: '2px solid #ccc', borderTop: index === 0 ? '2px solid #ccc' : 'none' }}>
                        <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                            <div style={{ padding: "3px" }}>
                                <Link to={`/app-details/${app.name}`}><strong>Name:</strong> {app.name}</Link>
                            </div>
                        </div>
                    </StandardListItem>
                ))}
            </List>
        </>
    );
}
