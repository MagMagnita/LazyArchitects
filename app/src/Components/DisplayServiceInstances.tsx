import React, { useState, useEffect } from "react";
import axios from 'axios';
import { List, StandardListItem } from '@ui5/webcomponents-react';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface ServiceInstance {
    id: string;
    serviceID: string;
    serviceName: string;
    boundApps: string;
}

export default function DisplayServiceInstances() {

    const [serviceInstances, setServiceInstances] = useState<ServiceInstance[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchServiceInstances = async () => {
            try {
                const response = await axios.get(`${serverUrl}/odata/v4/cf/ServiceInstances`);
                setServiceInstances(response.data.value);
                setLoading(false);
            } catch (error) {
                setError('Error fetching service instances');
                setLoading(false);
            }
        };
        fetchServiceInstances();
    }, []);

    if (loading) {
        return (
            <>
                <h1>Service Instances</h1>
                <div>Loading...</div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <h1>Service Instances</h1>
                <div>{error}</div>
            </>
        );
    }

    return (
        <>
            <h1>Service Instances</h1>
            <List>
                {serviceInstances.map((instance, index) => (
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
                            <div style={{ padding: "3px" }}><strong>ID:</strong> {instance.id}</div>
                            <div style={{ padding: "3px" }}><strong>Service ID:</strong> {instance.serviceID}</div>
                            <div style={{ padding: "3px" }}><strong>Service Name:</strong> {instance.serviceName}</div>
                            <div style={{ padding: "3px" }}><strong>Bound Apps:</strong> {instance.boundApps}</div>
                        </div>
                    </StandardListItem>
                ))}
            </List>
        </>
    );
}
