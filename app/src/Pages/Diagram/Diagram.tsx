import React, { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  Icon,
  Label,
  Popover,
  Title,
} from '@ui5/webcomponents-react';
import {
  SpaceDetailsData,
  AppDetailsData,
  AccountDetailsData,
} from './DiagramPage';
import { ReactComponent as PlaceholderService } from '../../assets/svg/icons/10001-placeholder-icon-for-sap-btp-services_sd.svg';
import { ReactComponent as CFRuntimeIcon } from '../../assets/svg/icons/10017-sap-btp_cloud-foundry-runtime_sd.svg';
import { ReactComponent as SapLogo } from '../../assets/svg/icons/sap_logo.svg';
import '@ui5/webcomponents-icons/dist/customer.js';
import '@ui5/webcomponents-icons/dist/responsive.js';
import '@ui5/webcomponents-icons/dist/arrow-bottom.js';
import '@ui5/webcomponents-icons/dist/arrow-right.js';
import { useDiagram } from './DiagramContext';
import { useRef } from 'react';
import DisplayAppDetails from './DisplayAppDetails';
import { serviceIcons } from '../../assets/svg/icons/iconMap';
import ServiceIcon from './ServiceIcon';

interface DiagramProps {
  spaceDetailsData: SpaceDetailsData[];
  accountDetailsData?: AccountDetailsData;
  appDetailsData?: AppDetailsData | null;
  detailLevel: 'Level 0' | 'Level 1' | 'Level 2';
  onAppSelect: (appName: string) => void;
  onSpaceSelect: (space: string) => void;
  selectedApp?: AppDetailsData | null;
  selectedSpaceId?: string | null;
}

export default function Diagram({
  spaceDetailsData,
  accountDetailsData,
  detailLevel,
  onAppSelect,
  onSpaceSelect,
  selectedApp,
  selectedSpaceId,
}: DiagramProps) {
  const diagramRef = useDiagram();
  const popoverRef = useRef(null);

  const handleButtonClick = () => {
    if (popoverRef.current) {
      const button = document.getElementById('openPopoverBtn');
      if (button) {
        // Use the native element method
        (popoverRef.current as any).showAt(button);
      }
    }
  };

  const getStatusColor = (state: string) => {
    return state.toLowerCase() === 'started' ? 'green' : 'red';
  };

  if (detailLevel === 'Level 0') {
    return (
      <Card
        style={{ height: '100%' }}
        header={
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          ></div>
        }
      >
        <div
          ref={diagramRef}
          style={{
            marginTop: '16px',
            marginBottom: '25px',
            padding: '25px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              paddingBottom: '32px',
            }}
          >
            <Title level='H3'>
              Diagram for the Account: {accountDetailsData?.globalAccountName}
            </Title>
          </div>
          <div
            id='diagram'
            style={{
              display: 'flex',
              justifyContent: 'space-evenly',
            }}
          >
            <div
              id='btp'
              style={{
                border: '2px solid #0070F2',
                borderRadius: '15px',
                backgroundColor: '#EBF8FF',
                padding: '25px',
                paddingTop: '15px',
                flex: 1,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <SapLogo width={50} height={50} />
                <Title
                  level='H5'
                  style={{ paddingTop: '16px', paddingLeft: '5px' }}
                >
                  BTP Global Account: {accountDetailsData?.globalAccountName}
                </Title>
              </div>
              <div
                id='subaccount'
                style={{
                  border: '2px solid #0070F2',
                  borderRadius: '15px',
                  backgroundColor: '#FFFFFF',
                  marginTop: '5px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    padding: '16px',
                  }}
                >
                  <Title
                    level='H5'
                    style={{ paddingTop: '16px', paddingLeft: '5px' }}
                  >
                    Sub Account: {accountDetailsData?.subAccountName}
                  </Title>
                </div>
                {spaceDetailsData ? (
                  <div
                    id='spaces row'
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-evenly',
                      padding: '0 15px 15px 15px',
                    }}
                  >
                    {spaceDetailsData.map((space: SpaceDetailsData) => (
                      <div
                        key={space.ID}
                        id={space.ID}
                        style={{
                          border: '2px solid #0070F2',
                          borderRadius: '15px',
                          backgroundColor: '#EBF8FF',
                          padding: '10px',
                          margin: '8px',
                          flex: 1,
                          cursor: 'pointer',
                        }}
                        onClick={() => onSpaceSelect(space.ID)}
                        onMouseEnter={(e) => {
                          (
                            e.currentTarget as HTMLElement
                          ).style.backgroundColor = '#0070F2';
                          (e.currentTarget as HTMLElement).style.color =
                            '#FFFFFF';
                          (e.currentTarget as HTMLElement).style.transform =
                            'scale(1.01)';
                        }}
                        onMouseLeave={(e) => {
                          (
                            e.currentTarget as HTMLElement
                          ).style.backgroundColor = '#EBF8FF';
                          (e.currentTarget as HTMLElement).style.color =
                            '#000000';
                          (e.currentTarget as HTMLElement).style.transform =
                            'scale(1)';
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'flex-start',
                            padding: '15px',
                          }}
                        >
                          <h3
                            style={{
                              paddingBottom: '16px',
                            }}
                          >
                            Cloud Foundry Space Name: {space.name}
                          </h3>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <span>No Spaces</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (detailLevel === 'Level 1' && selectedSpaceId) {
    const selectedSpace = spaceDetailsData.find(
      (space) => space.ID === selectedSpaceId
    );

    return (
      <Card
        style={{ height: '100%' }}
        header={
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          ></div>
        }
      >
        <div
          ref={diagramRef}
          style={{
            marginTop: '16px',
            marginBottom: '25px',
            padding: '25px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              paddingBottom: '32px',
            }}
          >
            <Title level='H3'>
              Diagram for the Space: {selectedSpace?.name}
            </Title>
          </div>
          <div
            id='diagram'
            style={{
              display: 'flex',
              justifyContent: 'space-evenly',
            }}
          >
            <div
              id='btp'
              style={{
                border: '2px solid #0070F2',
                borderRadius: '15px',
                backgroundColor: '#EBF8FF',
                padding: '25px',
                paddingTop: '15px',
                flex: 1,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <SapLogo width={50} height={50} />
                <Title
                  level='H5'
                  style={{ paddingTop: '16px', paddingLeft: '5px' }}
                >
                  BTP Global Account: {accountDetailsData?.globalAccountName}
                </Title>
              </div>
              <div
                id='subaccount'
                style={{
                  border: '2px solid #0070F2',
                  borderRadius: '15px',
                  backgroundColor: '#FFFFFF',
                  marginTop: '5px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-start',
                    padding: '16px',
                  }}
                >
                  <Title
                    level='H5'
                    style={{ paddingTop: '16px', paddingLeft: '5px' }}
                  >
                    Sub Account: {accountDetailsData?.subAccountName}
                  </Title>
                </div>
                <div
                  id='spaces row'
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-evenly',
                    padding: '0 15px 15px 15px',
                  }}
                >
                  <div
                    id={selectedSpace?.ID}
                    style={{
                      border: '2px solid #0070F2',
                      borderRadius: '15px',
                      backgroundColor: '#EBF8FF',
                      padding: '10px',
                      margin: '8px',
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        padding: '15px',
                      }}
                    >
                      <Title
                        level='H5'
                        style={{
                          paddingBottom: '16px',
                        }}
                      >
                        Cloud Foundry Space Name: {selectedSpace?.name}
                      </Title>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '5px',
                        }}
                      >
                        {selectedSpace?.applications.map((app) => (
                          <div
                            key={app.name}
                            style={{
                              border: '2px solid #0070F2',
                              borderRadius: '15px',
                              backgroundColor: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 'max-content',
                              height: '50px',
                              margin: '5px',
                              padding: '0 5px',
                              cursor: 'pointer',
                            }}
                            onClick={() => onAppSelect(app.name)}
                            onMouseEnter={(e) => {
                              (
                                e.currentTarget as HTMLElement
                              ).style.backgroundColor = '#0070F2';
                              (e.currentTarget as HTMLElement).style.color =
                                '#FFFFFF';
                              (e.currentTarget as HTMLElement).style.transform =
                                'scale(1.05)';
                            }}
                            onMouseLeave={(e) => {
                              (
                                e.currentTarget as HTMLElement
                              ).style.backgroundColor = '#FFFFFF';
                              (e.currentTarget as HTMLElement).style.color =
                                '#000000';
                              (e.currentTarget as HTMLElement).style.transform =
                                'scale(1)';
                            }}
                          >
                            {app.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  if (detailLevel === 'Level 2' && selectedApp) {
    const selectedSpace = spaceDetailsData.find(
      (space) => space.ID === selectedSpaceId
    );
    return (
      <Card
        style={{ height: '100%' }}
        header={
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <CardHeader titleText={selectedApp.name} />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '16px',
                  color: '#6a6d70',
                  paddingLeft: '16px',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: getStatusColor(selectedApp.state),
                    marginRight: '5px',
                  }}
                ></span>
                {selectedApp.state}
              </div>
            </div>

            <Button
              id='openPopoverBtn'
              onClick={handleButtonClick}
              design='Emphasized'
              style={{ marginRight: '16px' }}
            >
              Application Details
            </Button>
          </div>
        }
      >
        <Popover
          ref={popoverRef}
          className='footerPartNoPadding'
          headerText={`Application details for ${selectedApp.name}`}
          horizontalAlign='Center'
          opener='openPopoverBtn'
          placementType='Right'
          verticalAlign='Center'
        >
          <DisplayAppDetails appDetailsData={selectedApp} />
        </Popover>
        <div
          ref={diagramRef}
          style={{
            marginTop: '25px',
            marginBottom: '25px',
            padding: '25px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              paddingBottom: '15px',
            }}
          ></div>
          <div
            id='diagram'
            style={{ display: 'flex', justifyContent: 'space-evenly' }}
          >
            <div
              id='btp'
              style={{
                border: '2px solid #0070F2',
                borderRadius: '15px',
                backgroundColor: '#EBF8FF',
                padding: '25px',
                paddingTop: '15px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <SapLogo width={50} height={50} />
                <Title
                  level='H5'
                  style={{ paddingTop: '15px', paddingLeft: '5px' }}
                >
                  BTP Global Account: {accountDetailsData?.globalAccountName}
                </Title>
              </div>
              <div
                id='subaccount'
                style={{
                  border: '2px solid #0070F2',
                  borderRadius: '15px',
                  backgroundColor: '#FFFFFF',
                  marginTop: '5px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    padding: '15px',
                  }}
                >
                  <Title level='H5'>
                    Sub Account: {accountDetailsData?.globalAccountName}
                  </Title>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-evenly',
                      padding: '15px',
                      border: '2px solid #0070F2',
                      borderRadius: '15px',
                      backgroundColor: '#EBF8FF',
                      margin: '16px 8px',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      {' '}
                      <Title level='H5'>CF Space: {selectedSpace?.name}</Title>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        <CFRuntimeIcon width={40} height={40} />
                        <strong
                          style={{
                            fontSize: '10px',
                          }}
                        >
                          Cloud Foundry <br /> Runtime
                        </strong>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'flex-start',
                        padding: '15px',
                      }}
                    >
                      <div
                        key={selectedApp.name}
                        style={{
                          border: '2px solid #0070F2',
                          borderRadius: '15px',
                          backgroundColor: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 'max-content',
                          height: 'max-content',
                          margin: '5px',
                          padding: '16px',
                        }}
                      >
                        {' '}
                        {selectedApp.name}
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        {' '}
                        {selectedApp.services.length > 0 ? (
                          <div
                            id='services row'
                            style={{
                              display: 'flex',
                              flexDirection: 'row',
                              justifyContent: 'space-evenly',
                              flexWrap:
                                selectedApp.services.length > 3
                                  ? 'wrap'
                                  : 'nowrap',
                            }}
                          >
                            {selectedApp.services.map((service) => (
                              <div
                                key={service.ID}
                                style={{ padding: '10px', width: '25%' }}
                              >
                                <ServiceIcon
                                  serviceName={service.serviceName}
                                  size={40}
                                />
                                <div style={{ padding: '10px' }}>
                                  {service.serviceDisplayName}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div
                            style={{
                              margin: '0 16px',
                            }}
                          >
                            <span>No Services bound</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              id='otherPartied'
              style={{
                marginLeft: '10px',
              }}
            ></div>
          </div>
        </div>
      </Card>
    );
  }

  return null;
}
