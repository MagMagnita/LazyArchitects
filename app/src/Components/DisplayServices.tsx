import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Bar,
  Card,
  CardHeader,
  Icon,
  List,
  StandardListItem,
  Title,
} from '@ui5/webcomponents-react';
import { Link } from 'react-router-dom';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface ServiceInstance {
  id: string;
  boundApps: string;
}

interface Service {
  id: string;
  name: string;
  service: string;
  plan: string;
  instances: ServiceInstance[];
}

export default function DisplayServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(
          `${serverUrl}/odata/v4/catalog/Services`
        );
        setServices(response.data.value);
        setLoading(false);
      } catch (error) {
        setError('Error fetching services');
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  if (loading) {
    return (
      <>
        <h1>Services</h1>
        <div>Loading...</div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <h1>Services</h1>
        <div>{error}</div>
      </>
    );
  }

  return (
    <>
      <Bar design='Header' style={{ marginTop: '20px', marginBottom: '20px' }}>
        <span>
          <Title level='H2' style={{ marginBottom: '20px' }}>
            Services
          </Title>
        </span>
      </Bar>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '20px',
        }}
      >
        {services.map((service, index) => (
          <Card
            key={index}
            header={
              <CardHeader
                avatar={<Icon name='customer' />}
                status={`${index + 1} of ${services.length}`}
                titleText={service.name}
              />
            }
            style={{ width: '300px', margin: '10px' }}
          >
            <List>
              <StandardListItem>
                <Link
                  to={`/service-details/${service.name}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  title='Click to see service details'
                >
                  <Title level='H5'>Generate diagram</Title>
                </Link>
              </StandardListItem>
              <StandardListItem>
                Instances: {service.instances.length}
              </StandardListItem>
            </List>
          </Card>
        ))}
      </div>

      {/* <List>
        {services.map((service, index) => (
          <StandardListItem
            key={index}
            style={{
              minHeight: '280px',
              padding: '10px',
              borderBottom: '2px solid #ccc',
              borderTop: index === 0 ? '2px solid #ccc' : 'none',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                textAlign: 'left',
              }}
            >
              <div style={{ padding: '3px' }}>
                <strong>ID:</strong> {service.id}
              </div>
              <div style={{ padding: '3px' }}>
                <strong>Name:</strong> {service.name}
              </div>
              <div style={{ padding: '3px' }}>
                <strong>Service:</strong> {service.service}
              </div>
              <div style={{ padding: '3px' }}>
                <strong>Plan:</strong> {service.plan}
              </div>
              {service.instances.length > 0 ? (
                <div style={{ padding: '3px' }}>
                  <strong>Instances:</strong>
                  {service.instances.map((instance, instanceIndex) => (
                    <div key={instanceIndex} style={{ marginTop: '10px' }}>
                      <div>
                        <strong>Instance ID:</strong> {instance.id}
                      </div>
                      <div>
                        <strong>Bound Apps:</strong> {instance.boundApps}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ padding: '3px' }}>
                  <strong>No instances available</strong>
                </div>
              )}
            </div>
          </StandardListItem>
        ))}
      </List> */}
    </>
  );
}
