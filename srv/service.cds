using { db } from '../db/schema';

service CatalogService {
    entity Services as projection on db.Services;
    entity ServiceInstances as projection on db.ServiceInstances;
    entity Apps as projection on db.Apps;
    entity ServiceBindings as projection on db.ServiceBindings;
    entity ServicePlan as projection on db.ServicePlan;
    entity Spaces as projection on db.Spaces;
    entity AccountInformation as projection on db.AccountInformation;
}


/*
service CFService {
    entity Services {
    key id: String;
    name: String;
    service: String;
    plan: String;
    instances: Association to many ServiceInstances;
}

entity ServiceInstances {
    key id: String;
    serviceID: String;
    serviceName: String;
    boundApps: String; // List of apps bound to this service instance
}

entity Apps {
    key id: String;
    name: String;
    state: String;
    instances: Integer;
    memory: Integer;
    disk: Integer;
    urls: String;
}

entity ServiceBindings {
    key id: String;
    appID: String;
    appName: String;
    serviceInstanceID: String;
    serviceName: String;
}
}
*/