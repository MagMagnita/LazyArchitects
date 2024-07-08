import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import DisplayDiagramComponent from './DisplayDiagramComponent';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface ServiceInstance {
  ID: string;
  serviceID: string;
  serviceName: string;
  boundApps: string;
}

interface ServiceDetailsProps {
  ID: string;
  name: string;
  service: string;
  plan: string;
  instances: ServiceInstance[];
}

export default function ServiceDetails() {
  const { name } = useParams<{ name: string }>();
  const [serviceDetails, setServiceDetails] =
    useState<ServiceDetailsProps | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchServiceDetails = async () => {
      console.log(`Fetching details for service with name: ${name}`);

      try {
        const response = await axios.get(
          `${serverUrl}/odata/v4/catalog/Services`
        );
        console.log('API Response:', response.data);

        const services = response.data.value;
        const service = services.find(
          (service: ServiceDetailsProps) => service.name === name
        );

        if (services) {
          setServiceDetails(service);
          setError(null);
        } else {
          setError('Service not found');
        }
        setLoading(false);
      } catch (error) {
        console.error('Error fetching service details:', error);
        setError('Error fetching service details');
        setLoading(false);
      }
    };

    if (name) {
      fetchServiceDetails();
    } else {
      setError('No app name provided');
      setLoading(false);
    }
  }, [name]);

  if (loading) {
    return (
      <>
        <h1>Service Details</h1>
        <div>Loading...</div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <h1>Service Details</h1>
        <div>{error}</div>
      </>
    );
  }

  if (!serviceDetails) {
    return (
      <>
        <h1>Service Details</h1>
        <div>No details available</div>
      </>
    );
  }

  return (
    <>
      <h1>Service Details</h1>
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
            <strong>Service ID:</strong> {serviceDetails.ID}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Name:</strong> {serviceDetails.name}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Service:</strong> {serviceDetails.service}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Plan:</strong> {serviceDetails.plan}
          </div>
          <div style={{ padding: '3px' }}>
            <strong>Instance Number:</strong> {serviceDetails.instances.length}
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
            {serviceDetails.instances.length > 0 ? (
              <ul
                style={{
                  paddingLeft: '20px',
                  margin: 0,
                  listStyleType: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {serviceDetails.instances.map((instance) => (
                  <li
                    key={instance.ID}
                    style={{
                      padding: '3px 0',
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                    }}
                  >
                    <div>instanceID: {instance.ID}</div>
                    {/* <div>serviceID: {instance.serviceID}</div> */}
                    <div> Instance Name: {instance.serviceName}</div>
                    {instance.boundApps ? (
                      <div>
                        <div> Bound Apps: {instance.boundApps}</div>
                      </div>
                    ) : (
                      <span>No bound apps</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <span>No services bound</span>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
