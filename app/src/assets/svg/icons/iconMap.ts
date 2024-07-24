import { ReactComponent as eventMeshIcon } from './31037-sap-integration-suite_event-mesh_sd.svg';
import { ReactComponent as cloudIntegrationAutomationIcon } from './10002-cloud-integration-automation_sd.svg';
import { ReactComponent as objectStoreIcon } from './10009-object-store-on-sap-btp_sd.svg';
import { ReactComponent as auditLogMngmtIcon } from './10014-sap-audit-log-service_sd.svg';
import { ReactComponent as contIntegrIcon } from './10022-sap-continuous-integration-and-delivery_sd.svg';
import { ReactComponent as featureFlagsIcon } from './10028-sap-feature-flags-service_sd.svg';
import { ReactComponent as html5ApplRepoIcon } from './10030-sap-html5-application-repository-service-for-sap-btp_sd.svg';
import { ReactComponent as malwareScanIcon } from './10037-sap-malware-scanning-service_sd.svg';
import { ReactComponent as masterDataIntegrIcon } from './10039-sap-master-data-integration_sd.svg';
import { ReactComponent as printIcon } from './10041-sap-print-service_sd.svg';
import { ReactComponent as autoscalerIcon } from './20051-application-autoscaler_sd.svg';
import { ReactComponent as cloudManagementIcon } from './20053-sap-cloud-management-service-for-sap-btp_sd.svg';
import { ReactComponent as appLogIcon } from './20062-sap-application-logging-service-for-sap-btp_sd.svg';
import { ReactComponent as transportIcon } from './20076-sap-cloud-transport-management_sd.svg';
import { ReactComponent as connServIcon } from './20077-sap-connectivity-service_sd.svg';
import { ReactComponent as destinationIcon } from './20080-sap-destination-service_sd.svg';
import { ReactComponent as hanaIcon } from './20083-sap-hana-cloud_sd.svg';
import { ReactComponent as jobSchedulingIcon } from './20090-sap-job-scheduling-service_sd.svg';
import { ReactComponent as servManIcon } from './20098-service-manager_sd.svg';
import { ReactComponent as xsuaaIcon } from './31015-sap-authorization-and-trust-management-service_sd.svg';
import { ReactComponent as buildWorkZoneIcon } from './31018-sap-build-work-zone_advanced-edition_sd.svg';
import { ReactComponent as contAgentIcon } from './31021-sap-content-agent-service_sd.svg';
import { ReactComponent as sdmIcon } from './31026-sap-document-management-service_sd.svg';
import { ReactComponent as uasIcon } from './31047-sap-usage-data-management-service-for-sap-btp_sd.svg';
import { ReactComponent as alertNotificationIcon } from './31060-sap-alert-notification-service-for-sap-btp_sd.svg';
import { ReactComponent as sapBPAIcon } from './31067-sap-build-process-automation_sd.svg';
import { ReactComponent as credstoreIcon } from './31073-sap-credential-store_sd.svg';
import { ReactComponent as themeIcon } from './32147-ui-theme-designer_sd.svg';
import { ReactComponent as application } from './32133-sap-integration-suite_api-management_sd.svg';
import { ReactComponent as puzzleIcon } from './puzzle.svg';
import { ReactComponent as businessRuleIcon } from './business-rules.svg';
import { ReactComponent as cloudPortalServiceIcon } from './cloud_portal_service.svg';
import { ReactComponent as pkiIcon } from './pki_service.svg';
import { ReactComponent as extensionIcon } from './extension_service.svg';
import { ReactComponent as postgreSQLIcon } from './postgreSQL_service.svg';
import { ReactComponent as processVisibilityIcon } from './process_visibility_service.svg';
import { ReactComponent as placeHolderIcon } from './10001-placeholder-icon-for-sap-btp-services_sd.svg';

interface IconMapping {
  [key: string]: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
}

export const serviceIcons: IconMapping = {
  'enterprise-messaging': eventMeshIcon,
  cias: cloudIntegrationAutomationIcon,
  objectstore: objectStoreIcon,
  'auditlog-management': auditLogMngmtIcon,
  'cicd-service': contIntegrIcon,
  'feature-flags': featureFlagsIcon,
  'html5-apps-repo': html5ApplRepoIcon,
  'malware-scanner': malwareScanIcon,
  'one-mds': masterDataIntegrIcon,
  print: printIcon,
  autoscaler: autoscalerIcon,
  cis: cloudManagementIcon,
  'application-log': appLogIcon,
  transport: transportIcon,
  connectivity: connServIcon,
  destination: destinationIcon,
  hana: hanaIcon,
  jobscheduler: jobSchedulingIcon,
  'service-manager': servManIcon,
  xsuaa: xsuaaIcon,
  'build-workzone-advanced': buildWorkZoneIcon,
  'content-agent': contAgentIcon,
  sdm: sdmIcon,
  uas: uasIcon,
  'alert-notification': alertNotificationIcon,
  'process-automation-service': sapBPAIcon,
  credstore: credstoreIcon,
  theming: themeIcon,
  'apimanagement-apiportal.-trial': application,
  dynatrace: puzzleIcon,
  'data-lifecycle-services': puzzleIcon,
  'metering-service': puzzleIcon,
  comsapdemoreuse: puzzleIcon,
  functions: puzzleIcon,
  'lps-service': puzzleIcon,
  'business-rules': businessRuleIcon,
  portal: cloudPortalServiceIcon,
  'certificate-service': pkiIcon,
  'xfs-runtime': extensionIcon,
  'postgresql-db': postgreSQLIcon,
  processvisibility: processVisibilityIcon,
  'saas-registry': placeHolderIcon,
};
