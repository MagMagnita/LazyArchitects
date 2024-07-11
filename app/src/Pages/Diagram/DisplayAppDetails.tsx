import { Title } from '@ui5/webcomponents-react';
import { AppDetailsData } from './DiagramPage';

interface AppDetailsProps {
  appDetailsData: AppDetailsData;
}

export default function DisplayAppDetails({ appDetailsData }: AppDetailsProps) {
  return (
    <div
      style={{
        border: '2px solid #ccc',
        display: 'flex',
        flexDirection: 'column',
        margin: '25px',
        padding: '25px',
        borderRadius: '25px',
        flexGrow: '1',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          paddingBottom: '10px',
        }}
      >
        <Title level='H3'>App Details</Title>
      </div>
      <div
        style={{
          paddingLeft: '5px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
        }}
      >
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>Name:</strong>
          {appDetailsData.name}
        </div>
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>State:</strong>{' '}
          {appDetailsData.state}
        </div>
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>Instances:</strong>{' '}
          {appDetailsData.instances}
        </div>
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>Package Uploaded:</strong>{' '}
          {appDetailsData.packageUpdatedAt}
        </div>
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>Buildpack:</strong>{' '}
          {appDetailsData.buildpack}
        </div>
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>Memory:</strong>{' '}
          {appDetailsData.memory} MB
        </div>
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>Disk:</strong>{' '}
          {appDetailsData.disk} MB
        </div>
        <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>URLs:</strong>{' '}
          {appDetailsData.urls}
        </div>
        {/* <div
          style={{
            padding: '3px',
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          <strong style={{ marginRight: '10px' }}>Service Instances:</strong>
        </div>

        {appDetailsData.services.length > 0 ? (
          <div>
            <ul style={{ marginTop: '0px' }}>
              {appDetailsData.services.map((service) => (
                <li key={service.ID} style={{ padding: '10px' }}>
                  {service.serviceName === undefined ? (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>Name:</strong>
                      undefined
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>Name:</strong>
                      {service.serviceName}
                    </div>
                  )}

                  <div
                    style={{
                      padding: '3px',
                      display: 'flex',
                      justifyContent: 'flex-start',
                    }}
                  >
                    <strong style={{ marginRight: '10px' }}>ID:</strong>{' '}
                    {service.ID}
                  </div>

                  {service.serviceType === undefined ? (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>Type:</strong>
                      undefined
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>Type:</strong>
                      {service.serviceType}
                    </div>
                  )}

                  {service.servicePlanID === undefined ? (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>
                        Service Plan GUID:
                      </strong>
                      undefined
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>
                        Service Plan GUID:
                      </strong>
                      {service.servicePlanID[0].ID}
                    </div>
                  )}

                  {service.serviceSpaceID === undefined ? (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>Space:</strong>
                      undefined
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: '3px',
                        display: 'flex',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <strong style={{ marginRight: '10px' }}>Space:</strong>
                      {service.serviceSpaceID}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              padding: '10px',
            }}
          >
            <span>No services bound</span>
          </div>
        )} */}
      </div>
    </div>
  );
}
