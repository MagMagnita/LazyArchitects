namespace db;
using { cuid } from '@sap/cds/common';

entity Services: cuid {
    key ID        : Integer;
    name          : String;
    service       : String;
    plan          : String;
    displayName: String;
    instances     : Association to many ServiceInstances;
}

entity ServiceInstances: cuid {
    key ID        : String;
    serviceInstanceName   : String;
    serviceID     : String;
    serviceName: String;
    serviceDisplayName: String;
    serviceType: String;
    servicePlanID: String;
    serviceSpaceID: String;
    subAccountID   : String;
    boundApps     : String; 
    }

entity ServicePlan: cuid {
    key ID        : String;
    name          : String;
    free          : Boolean;
    instances     : Association to many ServiceInstances;
}

entity Spaces: cuid {
    key ID        : String;
    name          : String;
    organization      : String;
    applications: Association to many Apps;
}

entity Apps: cuid{
    key ID        : Integer;
    name          : String;
    state         : String;
    instances     : Integer;
    packageUpdatedAt : String;
    buildpack     : String;
    memory        : Integer;
    disk          : Integer;
    urls          : String;
    services      : Association to many ServiceInstances;
}

entity ServiceBindings: cuid {
    key ID           : String;
    appName          : String;
    serviceInstanceID: String;
    serviceName      : String;
    subAccountID   : String;
}

entity AccountInformation {
  globalAccountName : String;
  globalAccountID   : String;
  subAccountName    : String;
  subAccountID      : String;
}