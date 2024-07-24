import React from 'react';
import { serviceIcons } from '../../assets/svg/icons/iconMap';
import { ReactComponent as PlaceholderService } from '../../assets/svg/icons/10001-placeholder-icon-for-sap-btp-services_sd.svg';

interface ServiceIconProps {
  serviceName: string;
  size?: number;
}

const ServiceIcon: React.FC<ServiceIconProps> = ({
  serviceName,
  size = 24,
}) => {
  const SvgIcon = serviceIcons[serviceName];

  if (!SvgIcon) {
    console.warn(`Icon for service "${serviceName}" does not exist.`);
    return <PlaceholderService width={40} height={40} />;
  }

  return <SvgIcon width={size} height={size} />;
};

export default ServiceIcon;
