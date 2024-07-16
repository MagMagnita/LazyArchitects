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
      </div>
    </div>
  );
}
