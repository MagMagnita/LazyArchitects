namespace db;
using { cuid } from '@sap/cds/common';

entity Services: cuid {
    key ID        : Integer;
    name          : String;
    service       : String;
    plan          : String;
    instances     : Association to many ServiceInstances;
}

entity ServiceInstances: cuid {
    key ID        : String;
    serviceID     : String;
    serviceName   : String;
    serviceType: String;
    servicePlan: String;
    serviceSpace: String;
    boundApps     : String; 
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
}