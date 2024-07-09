import { useParams } from 'react-router-dom';
import DisplayAppDetails from './DisplayAppDetails';
import Diagram from './Diagram';
import DiagramSettings from './DiagramSettings';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { DiagramProvider } from './DiagramContext';

const serverUrl = process.env.REACT_APP_SERVER_URL;

export interface Service {
  ID: string;
  serviceID: string;
  serviceName: string;
  serviceType: string;
  servicePlan: string;
  serviceSpace: string;
}

export interface AppDetailsData {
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

export default function DiagramPage() {
  const { name } = useParams<{ name: string }>();
  const [appDetailsData, setAppDetailsData] = useState<AppDetailsData | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAppDetails = async () => {
      console.log(`Fetching details for app with name: ${name}`);

      try {
        const response = await axios.get(`${serverUrl}/odata/v4/catalog/Apps`);
        console.log('API Response:', response.data);

        const apps = response.data.value;
        const app = apps.find((app: AppDetailsData) => app.name === name);

        if (app) {
          setAppDetailsData(app);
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
        <div>Loading...</div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <div>{error}</div>
      </>
    );
  }

  if (!appDetailsData) {
    return (
      <>
        <div>No details available</div>
      </>
    );
  }

  return (
    <>
      {' '}
      <DiagramProvider>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-evenly',
            marginLeft: '5px',
            marginRight: '10px',
          }}
        >
          <div style={{ flex: '0 1 25%', maxWidth: '22%' }}>
            {' '}
            <DisplayAppDetails appDetailsData={appDetailsData} />
          </div>
          <div style={{ flex: '0 1 60%', maxWidth: '60%' }}>
            {' '}
            <Diagram appDetailsData={appDetailsData} />
          </div>
          <div style={{ flex: '0 1 15%', maxWidth: '18%' }}>
            {' '}
            <DiagramSettings />
          </div>
        </div>
      </DiagramProvider>
    </>
  );
}
