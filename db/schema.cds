namespace db;
using { cuid } from '@sap/cds/common';

entity Services: cuid {
    key ID        : Integer;
    name          : String;
    service       : String;
    plan          : String;
    boundApps     : String;
}

entity Apps: cuid{
    key ID        : Integer;
    name          : String;
    state         : String;
    instances     : Integer;
    memory        : Integer;
    disk          : Integer;
    urls          : String;
    services      : Association to Services;
}

entity ServiceBindings: cuid {
    key ID        : Integer;
    appID         : Association to Apps;
    serviceID     : Association to Services;
}