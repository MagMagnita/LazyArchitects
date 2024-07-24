import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { DiagramProvider } from './DiagramContext';
import Diagram from './Diagram';
import DiagramSettings from './DiagramSettings';
import DiagramServiceDetails from './DiagramServiceDetails';
import {
  BusyIndicator,
  Card,
  MessageStrip,
  Title,
} from '@ui5/webcomponents-react';

const serverUrl = process.env.REACT_APP_SERVER_URL;

export interface ServicePlanData {
  ID: string;
  servicePlanName: string;
  isFree: boolean;
  servicePlanID: string;
  instances: ServiceInstanceDetails[];
}

export interface ServiceInstanceDetails {
  ID: string;
  serviceInstanceName: string;
  serviceID: string;
  serviceName: string;
  serviceDisplayName: string;
  serviceType: string;
  servicePlanID: ServicePlanData;
  serviceSpaceID: string;
  subAccountID: string;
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
  services: ServiceInstanceDetails[];
}

export interface SpaceDetailsData {
  ID: string;
  name: string;
  organization: string;
  applications: { name: string }[];
}

export interface AccountDetailsData {
  globalAccountName: string;
  globalAccountID: string;
  subAccountName: string;
  subAccountID: string;
}

export default function DiagramPage() {
  const [appDetailsData, setAppDetailsData] = useState<
    AppDetailsData | undefined
  >(undefined);
  const [spaces, setSpaces] = useState<SpaceDetailsData[]>([]);
  const [accounts, setAccounts] = useState<AccountDetailsData | undefined>(
    undefined
  );
  const [organizationName, setOrganizationName] = useState<string | null>(null);
  const [selectedAppName, setSelectedAppName] = useState<string | undefined>(
    undefined
  );
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingAccounts, setLoadingAccounts] = useState<boolean>(true);
  const [loadingSpaces, setLoadingSpaces] = useState<boolean>(true);
  const [loadingAppDetails, setLoadingAppDetails] = useState<boolean>(false);
  const [detailLevel, setDetailLevel] = useState<
    'Level 0' | 'Level 1' | 'Level 2'
  >('Level 0');

  useEffect(() => {
    const fetchAccountDetails = async () => {
      setLoadingAccounts(true);
      try {
        // for development replace "api" with "http://localhost:4004" or whatever localhost port you are using
        const response = await axios.get(
          'api/odata/v4/catalog/AccountInformation'
        );
        console.log('API Response:', response.data);

        const accountsData: AccountDetailsData = response.data.value[0];

        if (!accountsData) {
          setError('No accounts found');
        } else {
          setAccounts(accountsData);
          setError(null);
        }
      } catch (error) {
        console.error('Error fetching account details:', error);
        setError('Error fetching account details');
      } finally {
        setLoadingAccounts(false);
      }
    };

    fetchAccountDetails();
  }, []);

  useEffect(() => {
    const fetchSpaceDetails = async () => {
      setLoadingSpaces(true);
      try {
        // for development replace "api" with "http://localhost:4004" or whatever localhost port you are using
        const response = await axios.get(
          'api/odata/v4/catalog/Spaces'
        );
        console.log('API Response:', response.data);

        const spacesData: SpaceDetailsData[] = response.data.value;

        if (spacesData.length === 0) {
          setError('No spaces found');
        } else {
          const orgName = spacesData[0].organization;
          const allBelongToSameOrg = spacesData.every(
            (space: SpaceDetailsData) => space.organization === orgName
          );

          if (!allBelongToSameOrg) {
            setError('Spaces belong to different organizations');
          } else {
            setSpaces(spacesData);
            setOrganizationName(orgName);
            setError(null);
          }
        }
      } catch (error) {
        console.error('Error fetching organization details:', error);
        setError('Error fetching organization details');
      } finally {
        setLoadingSpaces(false);
      }
    };

    fetchSpaceDetails();
  }, []);

  useEffect(() => {
    const fetchAppDetails = async () => {
      if (!selectedAppName) return;

      setLoadingAppDetails(true);
      console.log(`Fetching details for app with name: ${selectedAppName}`);

      try {
        // for development replace "api" with "http://localhost:4004" or whatever localhost port you are using
        const response = await axios.get('api/odata/v4/catalog/Apps');
        console.log('API Response:', response.data);

        const apps = response.data.value;
        const app = apps.find(
          (app: AppDetailsData) => app.name === selectedAppName
        );

        if (app) {
          console.log('app details:', app);
          setAppDetailsData(app);
          setError(null);
        } else {
          setError('App not found');
        }
      } catch (error) {
        console.error('Error fetching app details:', error);
        setError('Error fetching app details');
      } finally {
        setLoadingAppDetails(false);
      }
    };

    if (selectedAppName) {
      fetchAppDetails();
    }
  }, [selectedAppName]);

  useEffect(() => {
    console.log('Updated appDetailsData:', appDetailsData);
  }, [appDetailsData]);

  useEffect(() => {
    console.log('Updated accounts:', accounts);
  }, [accounts]);

  const handleDetailLevelChange = useCallback(
    (level: 'Level 0' | 'Level 1' | 'Level 2') => {
      setDetailLevel(level);
    },
    []
  );

  const handleAppSelection = useCallback((appName: string) => {
    setSelectedAppName(appName);
    setAppDetailsData(undefined);
    setLoadingAppDetails(true);
    setDetailLevel('Level 2');
  }, []);

  const handleSpaceSelection = useCallback((spaceId: string) => {
    setSelectedSpaceId(spaceId);
    setSelectedSpace(spaceId);
    setDetailLevel('Level 1');
  }, []);

  if (loadingAccounts || loadingSpaces) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: '#f0f0f0',
        }}
      >
        <Card
          style={{
            width: '300px',
            textAlign: 'center',
          }}
        >
          <BusyIndicator
            active
            size='Medium'
            style={{
              marginTop: '20px',
            }}
          />
          <Title level='H6' style={{ margin: '10px 0 20px 0' }}>
            Loading {loadingAccounts ? 'Account' : 'Space'} Details
          </Title>
        </Card>
      </div>
    );
  }

  if (loadingAppDetails) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          backgroundColor: '#f0f0f0',
        }}
      >
        <Card
          style={{
            width: '300px',
            textAlign: 'center',
          }}
        >
          <BusyIndicator
            active
            size='Medium'
            style={{
              marginTop: '20px',
            }}
          />
          <Title level='H6' style={{ margin: '10px 0 20px 0' }}>
            Loading Application Details
          </Title>
        </Card>
      </div>
    );
  }

  return (
    <DiagramProvider>
      {error && (
        <MessageStrip
          design='Negative'
          style={{ marginBottom: '16px' }}
          hideCloseButton={false}
          onClose={() => setError(null)}
        >
          {error}
        </MessageStrip>
      )}
      <div
        style={{
          display: 'flex',
          boxSizing: 'border-box',
          flexDirection: 'column',
          height: 'calc(100vh - 52px)',
          margin: '0 auto',
          backgroundColor: '#f7f7f7',
          padding: '16px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            flexGrow: 1,
          }}
        >
          <div
            style={{
              flex: '1',
              marginRight: '16px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                flexGrow: 1,
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Diagram
                spaceDetailsData={spaces}
                accountDetailsData={accounts}
                detailLevel={detailLevel}
                onAppSelect={handleAppSelection}
                onSpaceSelect={handleSpaceSelection}
                selectedApp={appDetailsData}
                selectedSpaceId={selectedSpaceId}
              />
            </div>
          </div>
          <div
            style={{
              flex: '0 0 300px',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                flexGrow: 1,
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <DiagramSettings
                onDetailLevelChange={handleDetailLevelChange}
                currentDetailLevel={detailLevel}
                appDetails={appDetailsData}
                spaces={spaces}
                selectedSpace={selectedSpace}
                selectedAppName={selectedAppName}
                spaceDetails={
                  spaces.find((space) => space.ID === selectedSpaceId) || null
                }
              />
            </div>
          </div>
        </div>
        {appDetailsData && detailLevel === 'Level 2' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: '16px',
            }}
          >
            <div
              style={{
                flex: '1',
                maxWidth: 'calc(100% - 32px)',
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                padding: '16px',
              }}
            >
              <DiagramServiceDetails services={appDetailsData.services} />
            </div>
          </div>
        )}
      </div>
    </DiagramProvider>
  );
}
