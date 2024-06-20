using { db } from '../db/schema';

service TestService {

    // serves the data from out test schema in db
    entity TestProjected as projection on db.Test;   

}