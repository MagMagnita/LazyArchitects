import { useParams } from 'react-router-dom';
import DisplayAppDetails from './DisplayAppDetails';
import DiagramSettings from './DiagramSettings';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { DiagramProvider } from './DiagramContext';
import DiagramServiceDetails from './DiagramServiceDetails';
import Diagram from './Diagram';

const serverUrl = process.env.REACT_APP_SERVER_URL;

export interface ServicePlanData {
  ID: string;
  servicePlanName: string;
  isFree: boolean;
  servicePlanID: string;
  instances: Service[];
}

export interface Service {
  ID: string;
  serviceID: string;
  serviceName: string;
  serviceType: string;
  servicePlanID: ServicePlanData[];
  serviceSpaceID: string;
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
  // const { name } = useParams<{ name: string }>();
  const [appDetailsData, setAppDetailsData] = useState<
    AppDetailsData | undefined
  >(undefined);
  const [spaces, setSpaces] = useState<SpaceDetailsData[]>([]);
  const [servicePlan, setServicePlan] = useState<ServicePlanData[]>([]);
  const [organizationName, setOrganizationName] = useState<string | null>(null);
  const [selectedAppName, setSelectedAppName] = useState<string | undefined>(
    undefined
  );
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingAppDetails, setLoadingAppDetails] = useState<boolean>(false);
  const [detailLevel, setDetailLevel] = useState<'L0' | 'L1' | 'L2'>('L0');

  useEffect(() => {
    const fetchSpaceDetails = async () => {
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

    fetchSpaceDetails();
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

  // useEffect(() => {
  //   const fetchServicePlanDetails = async () => {
  //     console.log('Fetching service plan details');
  //     try{
  //       const response = await axios.get(`${serverUrl}/odata/v4/catalog/ServicePlan`);
  //       console.log('API Response', response.data);

  //       const services = appDetailsData?.services;
  //       const plans = response.data.value;
  //       if(services){
  //         services.forEach(service => {
  //           const plan = plans.find((plan: ServicePlanData ) => plan.ID === service.servicePlan)
  //           setServicePlan(plan);
  //           console.log(plan);
  //           setError(null);
  //         } else {
  //           setError('Service Plan not found');
  //         }
  //         setLoading(false);
  //         });
  //       }

  //     }
  //   }
  // })

  const handleDetailLevelChange = (level: 'L0' | 'L1' | 'L2') => {
    setDetailLevel(level);
  };

  const handleAppSelection = (appName: string) => {
    setSelectedAppName(appName);
    setAppDetailsData(undefined);
    setLoadingAppDetails(true);
    setDetailLevel('L2'); // Automatically switch to L2 detail level when an app is selected
  };

  const handleSpaceSelection = (spaceId: string) => {
    setSelectedSpaceId(spaceId);
    setDetailLevel('L1'); // Automatically switch to L1 detail level when a space is selected
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (loadingAppDetails) {
    return <div>Loading app details...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!spaces.length) {
    return <div>No details available</div>;
  }

  return (
    <DiagramProvider>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: 'calc(100vh - 52px)', // Assuming the header height is 50px
          margin: '0 auto', // Centering the content
          backgroundColor: 'lightgray',
          // justifyContent: 'space-evenly',
          //alignItems: 'center',
        }}
      >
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
          <div
            style={{ flex: '0 1 80%', maxWidth: '1400px', marginLeft: '20px' }}
          >
            <Diagram
              spaceDetailsData={spaces}
              detailLevel={detailLevel}
              onAppSelect={handleAppSelection}
              onSpaceSelect={handleSpaceSelection}
              selectedApp={appDetailsData}
              selectedSpaceId={selectedSpaceId}
            />
          </div>
          <div
            style={{
              flex: '0 1 30%',
              maxWidth: '300px',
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
      </div>
    </DiagramProvider>
  );
}
