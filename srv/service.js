// service handler vor "service"
//const cds = require('@sap/cds');

//module.exports = async srv => {

    /*
    srv.on("READ", "TestProjected", async (srv) => {
        // only works after deployment
        //const CF = cds.connect.to("CF");
        //const result = await CF.send({
        //    method: 'GET',
        //    path: "/v3/apps"
        //});

        // format like the schema used in the service
        return [
            {
                ID: "29365561-ec77-46f3-9ab0-88b7f72a8df8",
                property1: "String"
            }
        ]
        
    })
    */
//}
const cds = require("@sap/cds");
const { execSync } = require("child_process");

// Hardcoded credentials for demonstration purposes
const cfApiUrl = "https://api.cf.eu10.hana.ondemand.com";
const cfEmail = "kriskokona@gmail.com"; // add email
const cfPassword = "Hamamet2000!"; // add password
const cfSpace = "dev";
const cfOrg = "cf-dts-integration-de";

async function cfLogin() {
  try {
    execSync(
      `cf login -a ${cfApiUrl} -u ${cfEmail} -p ${cfPassword} -o ${cfOrg} -s ${cfSpace}`,
      { stdio: "inherit" }
    );
    console.log("Logged into Cloud Foundry");
  } catch (error) {
    console.error("Error logging into Cloud Foundry:", error);
    throw error;
  }
}

module.exports = cds.service.impl(async function () {
  const { Test, Services, Apps, ServiceBindings } = this.entities;

  // Log into Cloud Foundry
  await cfLogin();

  this.on("READ", Services, async () => {
    try {
      const services = JSON.parse(execSync("cf curl /v2/services").toString());
      return services.resources.map((service) => ({
        name: service.entity.label,
        service: service.entity.service_plans_url, // Adjust according to the actual structure
        plan: service.entity.description,
        boundApps: service.entity.bindings_url, // Adjust according to the actual structure
      }));
    } catch (error) {
      console.error("Error fetching services:", error);
      return [];
    }
  });

  this.on("READ", Apps, async () => {
    try {
      const apps = JSON.parse(execSync("cf curl /v2/apps").toString());
      return apps.resources.map((app) => ({
        name: app.entity.name,
        state: app.entity.state,
        instances: app.entity.instances,
        memory: app.entity.memory,
        disk: app.entity.disk_quota,
        urls: app.entity.routes_url, // Adjust according to the actual structure
      }));
    } catch (error) {
      console.error("Error fetching apps:", error);
      return [];
    }
  });
  this.on("READ", ServiceBindings, async () => {
    try {
      const servicebindings = JSON.parse(
        execSync("cf curl /v2/service_bindings").toString()
      );
      return servicebindings.resources.map((servicebinding) => ({
        appID: servicebinding.entity.app_guid,
        serviceID: servicebinding.entity.service_instance_guid,
      }));
    } catch (error) {
      console.error("Error fetching service bindings:", error);
      return [];
    }
  });

  this.on("READ", Test, async () => {
    return [
        {
          ID: "1",
          property1: "Test 1"
        },
        {
          ID: "2",
          property1: "Test 2"
        }
    ];
  })

  // Enable CORS (for local development, adjust origin to your React app's URL)
  this.on('rest', (req, res, next) => {
    res.set('Access-Control-Allow-Origin', 'http://localhost:5173'); // Adjust as needed
    res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.set('Access-Control-Allow-Headers', 'Content-Type');
    res.set('Access-Control-Max-Age', '86400'); // 24 hours
    next();
  });
});

