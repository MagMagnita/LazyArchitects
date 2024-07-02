# Getting Started

Welcome to Lazy Architects.
In this project we want to monitor Apps, services, and their bindings from SAP Subaccounts via the Cloudfoundry API and model them so basic SAP solution diagrams.

# Project Structure

Our Project consists of a CAP Server as Backend and a React App as frontend.

File or Folder | Purpose
---------|----------

```
.
├── app                     -> Frontend react app
|   ├── build               -> Build react app ready to be serves by the server
|   ├── public              -> Static files, containing the index.html
|   └── src                 -> React app content
|       └── components      -> Pages and components 
|
├── db                      -> Domain models and data
├── srv                     -> Service models and backend code
├── mta.yaml                -> Build file
├── server.js               -> Serves the index.html as entry to react app
```

`app/` | content for UI frontends goes here
`db/` | your domain models and data go here
`srv/` | your service models and code go here
`package.json` | project metadata and configuration
`readme.md` | this getting started guide


## Next Steps

- Open a new terminal and run `cds watch`
- (in VS Code simply choose _**Terminal** > Run Task > cds watch_)
- Start adding content, for example, a [db/schema.cds](db/schema.cds).


## Learn More

Learn more at https://cap.cloud.sap/docs/get-started/.
