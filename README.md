# Welcome

Welcome to Lazy Architects.
In this project we want to monitor Apps, services, and their bindings from SAP Subaccounts via the Cloudfoundry API and model them so basic SAP solution diagrams.

# Project Structure

Our Project consists of a CAP Server as Backend and a React App as frontend.

```
.
├── app                     -> Frontend react app
│   ├── build               -> Build react app ready to be serves by the server
│   ├── public              -> Static files, containing the index.html
│   └── src                 -> React app content
│        ├── components     -> Components 
│        └── pages          -> Pages
│
├── approuter               -> routing related content for deployment
├── html5Deployer           -> deployment related content
├── db                      -> Domain models and data
├── srv                     -> Service models and backend code
├── mta.yaml                -> Build file
```

## How to start developing

- Open a new Terminal and login to cloudfoundry with `cf login`
- Then run `cds bind -2 lazyarchitects-destination`
- Then run `cds watch --profile hybrid` to start the backend server
- replace the `/api` in the requests with `/localhost:<your-port>`
- Open another terminal and run `cd app` then `npm start` to start the react dev server

## For production

- run `mbt build`
- run `cf deploy mta_archives/lazyarchitects_1.0.0.mtar`

## Learn More

Learn more at https://cap.cloud.sap/docs/get-started/.

## Link to Documentation

Visit: https://docs.google.com/document/d/1xiokc42LAyXWWYg0LMxafIHW_1mll0gH/edit
