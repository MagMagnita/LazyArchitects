namespace db;
using { cuid } from '@sap/cds/common'; // adds u id

// first demo of data model -> next task
// is deployed to SQLite DB on localhost
entity Test : cuid {
    property1: String;
}