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
│       └── components      -> Pages and components 
│
├── db                      -> Domain models and data
├── srv                     -> Service models and backend code
├── mta.yaml                -> Build file
├── server.js               -> Serves the index.html as entry to react app
```

## How to start developing

- Open a new Terminal and login to cloudfoundry with `cf login`
- Then run `cds bind -2 lazyarchitects-destination`
- Then run `cds watch --profile hybrid` to start the backend server
- Open another terminal and run `cd app` then `npm start` to start the react dev server
- Now you can still see the CAP application default screen with the endpoints with cds watch and work on the frontend with the react dev server
- In the `lazyarchitects/app/.env` you can check if the address of the backend is correctly set
    - Note: When changing the `.env` you need to save and start back and frontend again with step 1 & 2

## For production
- To make the CAP application serve our build react ap do the following steps:
    - Go to the .env file (`lazyarchitects/.env`) and change the `SERVER_MODE` to `production`
    - In a new terminal run `cd app` then `npm run build`. This builds the react app and recreates the `/build` folder.
    - In a new termial run:
        - `cds watch` (runs server and watches for changes) or 
        - `cds run` (starts server in current terminal session without automatic restarts on file chnages) or 
        - `cds start` (runs server detached from current terminal session, often used for deployment scripts)
        - Idk whats best here wanted to show you all options I think `cds run` suits this scenario best.

## Learn More

Learn more at https://cap.cloud.sap/docs/get-started/.

## Link to Documentation

Visit: https://docs.google.com/document/d/1xiokc42LAyXWWYg0LMxafIHW_1mll0gH/edit
