import React, { useState, useEffect } from "react";
import axios from 'axios';
import { List, StandardListItem } from '@ui5/webcomponents-react';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface ServiceBinding {
    id: string;
    appID: string;
    appName: string;
    serviceInstanceID: string;
    serviceName: string;
}

export default function DisplayServiceBindings() {

    const [serviceBindings, setServiceBindings] = useState<ServiceBinding[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchServiceBindings = async () => {
            try {
                const response = await axios.get(`${serverUrl}/odata/v4/cf/ServiceBindings`);
                setServiceBindings(response.data.value);
                setLoading(false);
            } catch (error) {
                setError('Error fetching service bindings');
                setLoading(false);
            }
        };
        fetchServiceBindings();
    }, []);

    if (loading) {
        return (
            <>
                <h1>Service Bindings</h1>
                <div>Loading...</div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <h1>Service Bindings</h1>
                <div>{error}</div>
            </>
        );
    }

    return (
        <>
            <h1>Service Bindings</h1>
            <List>
                {serviceBindings.map((binding, index) => (
                    <StandardListItem 
                        key={index} 
                        style={{
                            minHeight: "180px", 
                            padding: "10px", 
                            borderBottom: '2px solid #ccc', 
                            borderTop: index === 0 ? '2px solid #ccc' : 'none'
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                            <div style={{ padding: "3px" }}><strong>ID:</strong> {binding.id}</div>
                            <div style={{ padding: "3px" }}><strong>App ID:</strong> {binding.appID}</div>
                            <div style={{ padding: "3px" }}><strong>App Name:</strong> {binding.appName}</div>
                            <div style={{ padding: "3px" }}><strong>Service Instance ID:</strong> {binding.serviceInstanceID}</div>
                            <div style={{ padding: "3px" }}><strong>Service Name:</strong> {binding.serviceName}</div>
                        </div>
                    </StandardListItem>
                ))}
            </List>
        </>
    );
}
