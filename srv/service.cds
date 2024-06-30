using { db } from '../db/schema';

//service TestService {

    // serves the data from out test schema in db
//    entity TestProjected as projection on db.Test;   

//}

service CatalogService {
    entity Services as projection on db.Services;
    entity Apps as projection on db.Apps;
    entity ServiceBindings as projection on db.ServiceBindings;
}

