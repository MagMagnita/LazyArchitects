using { db } from '../db/schema';

//service TestService {

    // serves the data from out test schema in db
//    entity TestProjected as projection on db.Test;   

//}

service CFService {
    entity Services {
        key ID        : Integer;
            name      : String;
            service   : String;
            plan      : String;
            boundApps : String;
    }

    entity Apps {
        //  ID        : Integer;
        key name      : String;
            state     : String;
            instances : Integer;
            memory    : Integer;
            disk      : Integer;
            urls      : String;
        //  services  : Association to Services;
    }

    entity ServiceBindings {
        key ID        : Integer;
            appID     : String;
            serviceID : String;
    // Additional metadata as needed
    }

    entity Test {
        key ID        : Integer;
            property  : String;
    }
}

