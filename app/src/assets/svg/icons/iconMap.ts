import { ReactComponent as xsuaaIcon } from './31015-sap-authorization-and-trust-management-service_sd.svg';
import { ReactComponent as destinationIcon } from './20080-sap-destination-service_sd.svg';
interface IconMapping {
  [key: string]: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
}

export const serviceIcons: IconMapping = {
  xsuaa: xsuaaIcon,
  destination: destinationIcon,
};
