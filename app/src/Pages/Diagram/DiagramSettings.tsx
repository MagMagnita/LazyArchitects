import { useState, useEffect } from 'react';
import {
  Button,
  Dialog,
  Select,
  Title,
  Option,
  SideNavigation,
  SideNavigationItem,
  CardHeader,
  Card,
} from '@ui5/webcomponents-react';
import jsPDF from 'jspdf';
import { useDiagram } from './DiagramContext';
import '../../Components/DisplayDiagramComponent.css';
import { toPng } from 'html-to-image';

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
  serviceType: string;
  servicePlanID: ServicePlanData;
  serviceSpaceID: string;
}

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
  services: ServiceInstanceDetails[];
}

export interface SpaceDetailsData {
  ID: string;
  name: string;
  organization: string;
  applications: { name: string }[];
}

interface DiagramSettingsProps {
  onDetailLevelChange: (level: 'Level 0' | 'Level 1' | 'Level 2') => void;
  currentDetailLevel: 'Level 0' | 'Level 1' | 'Level 2';
  appDetails?: AppDetailsData;
  spaces: SpaceDetailsData[];
  selectedSpace?: string | null;
  selectedAppName?: string | undefined;
  spaceDetails?: SpaceDetailsData | null;
}

export default function DiagramSettings({
  onDetailLevelChange,
  currentDetailLevel,
  appDetails,
  spaces,
  selectedSpace,
  selectedAppName,
  spaceDetails,
}: DiagramSettingsProps) {
  const [openDialog, setOpenDialog] = useState(false);
  const [fileType, setFileType] = useState('png');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const diagramRef = useDiagram();

  const handleLevelChange = (event: any) => {
    const selectedLevel = event.detail.item.text as
      | 'Level 0'
      | 'Level 1'
      | 'Level 2';
  };

  const handleExport = () => {
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
  };

  const handleFileTypeChange = (event: any) => {
    setFileType(event.detail.selectedOption.value);
  };

  const handleSave = () => {
    if (diagramRef) {
      if (diagramRef.current) {
        const diagramContainer = diagramRef.current;

        diagramContainer.style.backgroundColor = 'white';

        toPng(diagramContainer)
          .then((dataUrl) => {
            if (typeof dataUrl === 'string') {
              if (fileType === 'png' || fileType === 'jpg') {
                const link = document.createElement('a');
                link.href = dataUrl;
                link.download = `solution_diagram.${fileType}`;
                link.click();
              } else if (fileType === 'pdf') {
                const pdf = new jsPDF('l', 'pt', 'a4');
                pdf.addImage(
                  dataUrl,
                  'PNG',
                  0,
                  0,
                  pdf.internal.pageSize.getWidth(),
                  pdf.internal.pageSize.getHeight()
                );
                pdf.save('solution_diagram.pdf');
              }
              setOpenDialog(false);
            }
          })
          .catch((error) => {
            console.error('Error exporting diagram:', error);
          });
      }
    }
  };

  const handleShare = () => {
    if (currentDetailLevel === 'Level 0' && spaces.length > 0) {
      const spaceDetails = spaces
        .map(
          (space) =>
            `Space Name: ${space.name}\nOrganization: ${space.organization}`
        )
        .join('\n\n');

      const email = 'recipient@example.com';
      const subject = 'Shared Diagram - L0 Level';
      const body = `The diagram attached has information regarding:\nSpaces in the organization:\n\n${spaceDetails.replace(
        /\n/g,
        '\n'
      )}`;

      const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoLink;
    } else if (currentDetailLevel === 'Level 1' && spaceDetails) {
      // Use spaceDetails prop here
      const apps = spaceDetails.applications
        .map((app) => `  - ${app.name}`)
        .join('\n');
      const spaceDetail = `Space Name: ${spaceDetails.name}\nOrganization: ${spaceDetails.organization}\nApplications:\n${apps}`;

      const email = 'recipient@example.com';
      const subject = 'Shared Diagram - L1 Level';
      const body = `The diagram attached has information regarding:\nSpace and its applications:\n\n${spaceDetail.replace(
        /\n/g,
        '\n'
      )}`;

      const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoLink;
    } else if (currentDetailLevel === 'Level 2' && appDetails) {
      const serviceDetails = appDetails.services
        .map(
          (service) =>
            `Service Name: ${service.serviceName}\nService Type: ${service.serviceType}\nService Plan: ${service.servicePlanID.servicePlanName}\nService Space: ${service.serviceSpaceID}`
        )
        .join('\n\n');

      const appDetail = `App Name: ${appDetails.name}\nState: ${appDetails.state}\nInstances: ${appDetails.instances}\nMemory: ${appDetails.memory} MB\nDisk: ${appDetails.disk} MB\nBuildpack: ${appDetails.buildpack}\nURLs: ${appDetails.urls}\n\nServices:\n${serviceDetails}`;

      const email = 'recipient@example.com';
      const subject = 'Shared Diagram - L2 Level';
      const body = `The diagram attached has information regarding the application and its services:\n\n${appDetail.replace(
        /\n/g,
        '\n'
      )}`;

      const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoLink;
    }
  };

  const showError = (message: string) => {
    setErrorMessage(message);
  };

  const handleLevelSelection = (level: 'Level 0' | 'Level 1' | 'Level 2') => {
    setErrorMessage(null);
    onDetailLevelChange(level);
  };

  useEffect(() => {
    if (selectedSpace || selectedAppName) {
      setErrorMessage(null);
    }
  }, [selectedSpace, selectedAppName]);

  return (
    <>
      <Card style={{ height: '100%' }} header={<CardHeader />}>
        <div style={{ margin: '25px', padding: '25px', borderRadius: '25px' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              paddingBottom: '10px',
            }}
          >
            <Title level='H3'>Settings</Title>
            <div
              style={{
                width: 'inherit',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <h4 style={{ margin: '20px 0' }}>Select Granularity Level</h4>
              <SideNavigation
                style={{
                  width: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                className='sidebar'
                onSelectionChange={handleLevelChange}
              >
                <SideNavigationItem
                  text='Level 0'
                  selected={currentDetailLevel === 'Level 0'}
                  onClick={() => handleLevelSelection('Level 0')}
                />
                <SideNavigationItem
                  text='Level 1'
                  selected={currentDetailLevel === 'Level 1'}
                  disabled={!selectedSpace}
                  onClick={() =>
                    selectedSpace
                      ? handleLevelSelection('Level 1')
                      : showError('No space selected from diagram!')
                  }
                />
                <SideNavigationItem
                  text='Level 2'
                  selected={currentDetailLevel === 'Level 2'}
                  disabled={!selectedAppName}
                  onClick={() =>
                    selectedAppName
                      ? handleLevelSelection('Level 2')
                      : showError('No app selected from diagram!')
                  }
                />
              </SideNavigation>
              {errorMessage && (
                <p style={{ color: 'red', fontWeight: 'bold' }}>
                  {errorMessage}
                </p>
              )}
              <Button
                design='Emphasized'
                onClick={handleExport}
                style={{ margin: '20px 0' }}
              >
                Export Diagram
              </Button>
              <Button
                design='Emphasized'
                onClick={handleShare}
                style={{ margin: '5px 0' }}
              >
                Share Diagram
              </Button>
              <Dialog
                open={openDialog}
                onAfterClose={handleDialogClose}
                headerText='Export Diagram'
              >
                <div style={{ padding: '16px' }}>
                  <Select valueState='None' onChange={handleFileTypeChange}>
                    <Option value='png'>PNG</Option>
                    <Option value='jpg'>JPG</Option>
                    <Option value='pdf'>PDF</Option>
                  </Select>
                  <div style={{ marginTop: '16px' }}>
                    <Button
                      design='Emphasized'
                      style={{ margin: '10px' }}
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                    <Button
                      design='Transparent'
                      style={{ margin: '10px' }}
                      onClick={handleDialogClose}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </Dialog>
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}
