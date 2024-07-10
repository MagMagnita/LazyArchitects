import { useParams } from 'react-router-dom';
import DisplayAppDetails from './DisplayAppDetails';
import AppDiagram from './AppDiagram';
import DiagramSettings from './DiagramSettings';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { DiagramProvider } from './DiagramContext';
import DiagramServiceDetails from './DiagramServiceDetails';
import SpaceDiagram from './SpaceDiagram';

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

export interface SpaceDetailsData {
  ID: string;
  name: string;
  organization: string;
  applications: { name: string }[];
}

export default function DiagramPage() {
  const { name } = useParams<{ name: string }>();
  const [appDetailsData, setAppDetailsData] = useState<AppDetailsData | null>(
    null
  );
  const [spaces, setSpaces] = useState<SpaceDetailsData[]>([]);
  const [organizationName, setOrganizationName] = useState<string | null>(null);
  const [selectedAppName, setSelectedAppName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [detailLevel, setDetailLevel] = useState<'L0' | 'L1' | 'L2'>('L0');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        // Fetch spaces belonging to the organization
        const response = await axios.get(
          `${serverUrl}/odata/v4/catalog/Spaces`
        );
        console.log('API Response:', response.data);

        const spacesData: SpaceDetailsData[] = response.data.value;

        if (spacesData.length === 0) {
          setError('No spaces found');
          setLoading(false);
          return;
        }

        // Assume all spaces belong to the same organization and get the organization name from the first space
        const orgName = spacesData[0].organization;
        const allBelongToSameOrg = spacesData.every(
          (space: SpaceDetailsData) => space.organization === orgName
        );

        if (!allBelongToSameOrg) {
          setError('Spaces belong to different organizations');
          setLoading(false);
          return;
        }

        // Set spaces and organization name
        setSpaces(spacesData);
        setOrganizationName(orgName);
        setError(null);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching organization details:', error);
        setError('Error fetching organization details');
        setLoading(false);
      }
    };

    fetchDetails();
  }, []);

  useEffect(() => {
    const fetchAppDetails = async () => {
      if (!selectedAppName) return;

      console.log(`Fetching details for app with name: ${selectedAppName}`);

      try {
        const response = await axios.get(`${serverUrl}/odata/v4/catalog/Apps`);
        console.log('API Response:', response.data);

        const apps = response.data.value;
        const app = apps.find(
          (app: AppDetailsData) => app.name === selectedAppName
        );

        if (app) {
          console.log('app details:', app);
          setAppDetailsData(app);
          console.log(appDetailsData);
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

    if (selectedAppName) {
      fetchAppDetails();
    }
  }, [selectedAppName]);

  useEffect(() => {
    const fetchAppDetails = async () => {
      if (!selectedAppName) return;

      console.log(`Fetching details for app with name: ${selectedAppName}`);

      try {
        const response = await axios.get(`${serverUrl}/odata/v4/catalog/Apps`);
        console.log('API Response:', response.data);

        const apps = response.data.value;
        const app = apps.find(
          (app: AppDetailsData) => app.name === selectedAppName
        );

        if (app) {
          console.log('app details:', app);
          setAppDetailsData(app);
          console.log(appDetailsData);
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

    if (selectedAppName) {
      fetchAppDetails();
    }
  }, [selectedAppName]);

  const handleDetailLevelChange = (level: 'L0' | 'L1' | 'L2') => {
    setDetailLevel(level);
  };

  const handleAppSelection = (appName: string) => {
    setSelectedAppName(appName);
    setDetailLevel('L2'); // Automatically switch to L2 detail level when an app is selected
  };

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

  if (!spaces.length) {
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
            justifyContent: 'space-between',
            marginLeft: '5px',
            marginRight: '10px',
            marginBottom: '10px',
            marginTop: '20px',
          }}
        >
          <div style={{ flex: '0 1 70%', maxWidth: '70%', marginLeft: '20px' }}>
            {detailLevel !== 'L2' ? (
              <SpaceDiagram
                spaceDetailsData={spaces}
                detailLevel={detailLevel}
                onAppSelect={handleAppSelection}
              />
            ) : (
              appDetailsData && (
                <AppDiagram
                  spaceDetailsData={spaces}
                  appDetailsData={appDetailsData}
                />
              )
            )}
          </div>
          <div
            style={{
              flex: '0 1 30%',
              maxWidth: '25%',
              marginLeft: '5px',
              marginRight: '20px',
            }}
          >
            <DiagramSettings
              currentDetailLevel={detailLevel}
              onDetailLevelChange={handleDetailLevelChange}
            />
          </div>
        </div>
        {appDetailsData && detailLevel === 'L2' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              marginLeft: '5px',
              marginRight: '10px',
            }}
          >
            <div
              style={{
                flex: '1 1 100%',
                maxWidth: '100%',
                marginLeft: '20px',
                marginRight: '20px',
              }}
            >
              <DiagramServiceDetails services={appDetailsData.services} />
            </div>
          </div>
        )}
      </DiagramProvider>
    </>
  );
}
