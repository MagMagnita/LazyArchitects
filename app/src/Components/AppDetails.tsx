import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import DisplayDiagramComponent from './DisplayDiagramComponent';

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

  return (
    <>
      <h1>App Details</h1>
      <div
        style={{
          boxSizing: 'border-box',
          margin: 16,
        }}
      >
        <div
          style={{
            padding: '10px',
            borderBottom: '2px solid #ccc',
            borderTop: '2px solid #ccc',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          <div style={{ padding: '3px' }}>
            <strong>Name:</strong> {appDetails.name}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>State:</strong> {appDetails.state}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Instances:</strong> {appDetails.instances}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Package Uploaded:</strong> {appDetails.packageUpdatedAt}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Buildpack:</strong> {appDetails.buildpack}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Memory:</strong> {appDetails.memory} MB
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Disk:</strong> {appDetails.disk} MB
          </div>
          <div style={{ padding: '3px' }}>
            <strong>URLs:</strong> {appDetails.urls}
          </div>
          <div
            style={{
              padding: '3px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            <strong>Service Instances:</strong>
            {appDetails.services.length > 0 ? (
              <ul
                style={{
                  paddingLeft: '20px',
                  margin: 0,
                  listStyleType: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {appDetails.services.map((service) => (
                  <li
                    key={service.ID}
                    style={{
                      padding: '3px 0',
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}
                  >
                    <div>ID: {service.ID}</div>
                    <div>ServiceID: {service.serviceID}</div>
                    <div>Name:{service.serviceName}</div>
                    <div>Type: {service.serviceType}</div>
                    <div>Service Plan GUID: {service.servicePlan}</div>
                    <div>Service Space: {service.serviceSpace}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <span>No services bound</span>
            )}
          </div>
        </div>

        <DisplayDiagramComponent />
      </div>
    </>
  );
}
