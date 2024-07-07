import React from 'react';
import {Title } from '@ui5/webcomponents-react';
import { AppDetailsData } from './DiagramPage';
import { Service } from './DiagramPage';

// name : string, appDetails : AppDetailsProps | null, error : string | null, loading : boolean
interface AppDetailsProps {
    appDetailsData : AppDetailsData;
    error : string | null;
    loading : boolean;
}

export default function DisplayAppDetails({appDetailsData, error, loading}: AppDetailsProps) {

    appDetailsData.services.map(service => (
        console.log("ServiceType: ", service.serviceType)
    ))

    return (
        <div style={{border: '2px solid #ccc' , display: "flex", flexDirection: "column", margin: "25px", padding: "25px", borderRadius: "25px", flexGrow: "1"}}>
            <div style={{display: "flex", justifyContent: "flex-start", paddingBottom: "10px"}}>
                <Title level='H3'>App Details</Title>
            </div>
            <div style={{ paddingLeft: "5px", display: "flex", flexDirection: "column", justifyContent: "flex-start"}}>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Name:</strong>{appDetailsData.name}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>State:</strong> {appDetailsData.state}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Instances:</strong> {appDetailsData.instances}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Package Uploaded:</strong> {appDetailsData.packageUpdatedAt}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Buildpack:</strong> {appDetailsData.buildpack}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Memory:</strong> {appDetailsData.memory} MB</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Disk:</strong> {appDetailsData.disk} MB</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>URLs:</strong> {appDetailsData.urls}</div>
                <div style={{ padding: "3px", display: "flex", justifyContent: "flex-start" }}><strong style={{ marginRight: "10px"}}>Service Instances:</strong></div>
                <div>
                    {appDetailsData.services.length > 0 ? (
                        <ul style={{ marginTop: "0px"}}>
                            {appDetailsData.services.map(service => (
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