import { Card, CardHeader, Icon, Title } from '@ui5/webcomponents-react';
import { SpaceDetailsData } from './DiagramPage';
import { ReactComponent as SapLogo } from '../../assets/svg/sap_logo.svg';
import '@ui5/webcomponents-icons/dist/customer.js';
import '@ui5/webcomponents-icons/dist/responsive.js';
import '@ui5/webcomponents-icons/dist/arrow-bottom.js';
import '@ui5/webcomponents-icons/dist/arrow-right.js';
import { useDiagram } from './DiagramContext';

interface SpaceDiagramProps {
  spaceDetailsData: SpaceDetailsData[];
  detailLevel: 'L0' | 'L1' | 'L2';
  onAppSelect: (appName: string) => void;
}

export default function SpaceDiagram({
  spaceDetailsData,
  detailLevel,
  onAppSelect,
}: SpaceDiagramProps) {
  const diagramRef = useDiagram();

  if (!spaceDetailsData) {
    return <div>Loading space details...</div>;
  }

  return (
    <>
      <Card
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
            <Title level='H5'>
              Diagram for the Account: {spaceDetailsData[0].organization}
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
                  BTP Global Account: {spaceDetailsData[0].organization}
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
                    Sub Account: {spaceDetailsData[0].organization}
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
                            Cloud Foundry Name: {space.name}
                          </Title>
                          {detailLevel === 'L1' && (
                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '5px',
                              }}
                            >
                              {space.applications.map((app) => (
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
                                    (
                                      e.currentTarget as HTMLElement
                                    ).style.color = '#FFFFFF';
                                    (
                                      e.currentTarget as HTMLElement
                                    ).style.transform = 'scale(1.05)';
                                  }}
                                  onMouseLeave={(e) => {
                                    (
                                      e.currentTarget as HTMLElement
                                    ).style.backgroundColor = '#FFFFFF';
                                    (
                                      e.currentTarget as HTMLElement
                                    ).style.color = '#000000';
                                    (
                                      e.currentTarget as HTMLElement
                                    ).style.transform = 'scale(1)';
                                  }}
                                >
                                  {app.name}
                                </div>
                              ))}
                            </div>
                          )}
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
    </>
  );
}
