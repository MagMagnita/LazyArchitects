import React, { useRef } from 'react';
import { Button, Card, CardHeader, Popover } from '@ui5/webcomponents-react';
import { Service } from './DiagramPage';

interface DiagramServiceDetailsProps {
  services: Service[];
}

const DiagramServiceDetails: React.FC<DiagramServiceDetailsProps> = ({
  services,
}) => {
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

  // console.log('Services:', services);

  return (
    <Card
      header={
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <CardHeader titleText='Service Instances' />
          <Button id='openPopoverBtn' onClick={handleButtonClick}>
            Service Details
          </Button>
        </div>
      }
    >
      <Popover
        ref={popoverRef}
        className='footerPartNoPadding'
        headerText={`Service Details`}
        horizontalAlign='Center'
        opener='openPopoverBtn'
        placementType='Right'
        verticalAlign='Center'
      >
        {services.length > 0 ? (
          services.map((service) => (
            <div
              key={service.ID}
              style={{
                padding: '10px',
                borderBottom: '1px solid #ddd',
              }}
            >
              <div style={{ padding: '3px 0' }}>
                <strong>ID:</strong> {service.ID}
              </div>
              <div style={{ padding: '3px 0' }}>
                <strong>Service ID:</strong> {service.serviceID}
              </div>
              <div style={{ padding: '3px 0' }}>
                <strong>Name:</strong> {service.serviceName}
              </div>
              <div style={{ padding: '3px 0' }}>
                <strong>Type:</strong> {service.serviceType}
              </div>
              <div style={{ padding: '3px 0' }}>
                <strong>Plan:</strong> {service.servicePlan}
              </div>
              <div style={{ padding: '3px 0' }}>
                <strong>Space:</strong> {service.serviceSpace}
              </div>
            </div>
          ))
        ) : (
          <div style={{ padding: '10px', textAlign: 'center', color: '#888' }}>
            <span>No services bound</span>
          </div>
        )}
      </Popover>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        {services.length > 0 ? (
          services.map((service) => (
            <div
              key={service.ID}
              style={{
                flex: '1 1 300px',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                background: '#fff',
                display: 'flex',
                flexDirection: 'column',
                marginBottom: '30px',
                marginLeft: '20px',
              }}
            >
              {service.serviceName !== undefined && (
                <div style={{ padding: '3px 0', display: 'flex' }}>
                  <strong style={{ width: '120px' }}>Name:</strong>
                  {service.serviceName}
                </div>
              )}
            </div>
          ))
        ) : (
          <div
            style={{
              padding: '10px',
              textAlign: 'center',
              color: '#888',
              flex: '1 1 100%',
            }}
          >
            <span>No services bound to this application</span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default DiagramServiceDetails;
