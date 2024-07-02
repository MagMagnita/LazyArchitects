using { db } from '../db/schema';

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
