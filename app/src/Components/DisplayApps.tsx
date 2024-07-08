import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  List,
  StandardListItem,
  Card,
  CardHeader,
  Icon,
  Title,
  Bar,
} from '@ui5/webcomponents-react';
import { Link } from 'react-router-dom';

const serverUrl = process.env.REACT_APP_SERVER_URL;

interface Service {
  ID: string;
  serviceID: string;
  serviceName: string;
}

interface App {
  ID: string;
  name: string;
  state: string;
  instances: number;
  memory: number;
  disk: number;
  urls: string;
  services: Service[];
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
        <h1>Applications</h1>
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
      <Bar design='Header' style={{ marginTop: '20px', marginBottom: '20px' }}>
        <span>
          <Title level='H2' style={{ marginBottom: '20px' }}>
            Applications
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
        {apps.map((app, index) => (
          <Card
            key={index}
            header={
              <CardHeader
                avatar={<Icon name='customer' />}
                status={`${index + 1} of ${apps.length}`}
                subtitleText={app.state}
                titleText={app.name}
              />
            }
            style={{ width: '300px', margin: '10px' }}
          >
            <List>
              <StandardListItem>
                <Link
                  to={`/app-details/${app.name}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                  title='Click to generate diagrams for this app'
                >
                  <Title level='H5'>Generate diagram</Title>
                </Link>
              </StandardListItem>
              <StandardListItem>
                Number of services: {app.services.length}
              </StandardListItem>
            </List>
          </Card>
        ))}
      </div>
    </>
  );
}
