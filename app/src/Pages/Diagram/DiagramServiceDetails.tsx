import React, { useRef, useState } from 'react';
import { Button, Card, CardHeader, Popover } from '@ui5/webcomponents-react';
import { ServiceInstanceDetails } from './DiagramPage';

interface DiagramServiceDetailsProps {
  services: ServiceInstanceDetails[];
}

const DiagramServiceDetails: React.FC<DiagramServiceDetailsProps> = ({
  services,
}) => {
  const [expandedServiceIds, setExpandedServiceIds] = useState<string[]>([]);

  const handleExpandClick = (serviceId: string) => {
    setExpandedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  console.log('Services:', services);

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
        </div>
      }
    >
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
                margin: '0 20px 20px 20px',
                transition: 'height 0.3s ease',
                height: expandedServiceIds.includes(service.ID)
                  ? 'auto'
                  : '50px', // Fixed height for non-expanded state
                overflow: 'hidden',
              }}
            >
              {service.serviceName !== undefined && (
                <div
                  style={{
                    padding: '3px 0',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div
                    style={{
                      padding: '3px 0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      {' '}
                      <strong>Service Instance Name: </strong>
                      {service.serviceInstanceName}
                    </div>
                    <div>
                      {' '}
                      {expandedServiceIds.includes(service.ID) ? (
                        <Button
                          design='Transparent'
                          onClick={() => handleExpandClick(service.ID)}
                          icon='navigation-up-arrow'
                        >
                          Collapse
                        </Button>
                      ) : (
                        <Button
                          design='Transparent'
                          onClick={() => handleExpandClick(service.ID)}
                          icon='navigation-down-arrow'
                        >
                          Expand
                        </Button>
                      )}
                    </div>
                  </div>

                  {expandedServiceIds.includes(service.ID) && (
                    <div
                      style={{
                        padding: '3px 0',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        maxHeight: expandedServiceIds.includes(service.ID)
                          ? '300px'
                          : '0',
                        overflow: 'hidden',
                        transition: 'max-height 0.3s ease',
                      }}
                    >
                      <div style={{ padding: '3px 0' }}>
                        <strong>ID:</strong> {service.ID}
                      </div>
                      <div style={{ padding: '3px 0' }}>
                        <strong>Service ID:</strong> {service.serviceID}
                      </div>
                      <div style={{ padding: '3px 0' }}>
                        <strong> Service Name:</strong>{' '}
                        {service.serviceDisplayName}
                      </div>
                      <div style={{ padding: '3px 0' }}>
                        <strong>Type:</strong> {service.serviceType}
                      </div>
                      <div style={{ padding: '3px 0' }}>
                        <strong>Plan:</strong>{' '}
                        {service.servicePlanID.servicePlanName}
                      </div>
                      <div style={{ padding: '3px 0' }}>
                        <strong>Paid:</strong>{' '}
                        {service.servicePlanID.isFree ? 'No' : 'Yes'}
                      </div>
                    </div>
                  )}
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
