const cds = require("@sap/cds");
const { execSync } = require("child_process");

// Hardcoded credentials for demonstration purposes
const cfApiUrl = "https://api.cf.eu10.hana.ondemand.com";
const cfEmail = "kriskokona@gmail.com";
const cfPassword = "Hamamet2000!";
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
  const { Services, ServiceInstances, Apps, ServiceBindings } = this.entities;

  // Log into Cloud Foundry
  await cfLogin();

  this.on("READ", Services, async () => {
    try {
      const services = JSON.parse(execSync("cf curl /v2/services").toString());
      const serviceInstances = JSON.parse(execSync("cf curl /v2/service_instances").toString());
      const serviceBindings = JSON.parse(execSync("cf curl /v2/service_bindings").toString());
      const apps = JSON.parse(execSync("cf curl /v2/apps").toString());

      const appsMap = apps.resources.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      const servicesMap = services.resources.reduce((map, service) => {
        const serviceId = service.metadata.guid;
        map[serviceId] = {
          id: serviceId,
          name: service.entity.label,
          service: service.entity.service_plans_url,
          plan: service.entity.description,
          instances: []
        };
        return map;
      }, {});

      serviceInstances.resources.forEach(instance => {
        const serviceID = instance.entity.service_guid;
        if (servicesMap[serviceID]) {
          const boundApps = serviceBindings.resources
            .filter(binding => binding.entity.service_instance_guid === instance.metadata.guid)
            .map(binding => appsMap[binding.entity.app_guid] || "Unknown")
            .join(', '); 

          servicesMap[serviceID].instances.push({
            id: instance.metadata.guid,
            boundApps: boundApps
          });
        }
      });

      return Object.values(servicesMap);
    } catch (error) {
      console.error("Error fetching services:", error);
      return [];
    }
  });

  this.on("READ", ServiceInstances, async () => {
    try {
      const serviceInstances = JSON.parse(execSync("cf curl /v2/service_instances").toString());
      const serviceBindings = JSON.parse(execSync("cf curl /v2/service_bindings").toString());
      const services = JSON.parse(execSync("cf curl /v2/services").toString());
      const servicesMap = services.resources.reduce((map, service) => {
        map[service.metadata.guid] = service.entity.label; // Map service ID to service name
        return map;
      }, {});
      const apps = JSON.parse(execSync("cf curl /v2/apps").toString());
      const appsMap = apps.resources.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name; // Map app ID to app name
        return map;
      }, {});

      return serviceInstances.resources.map(instance => {
        const serviceID = instance.entity.service_guid;
        const boundApps = serviceBindings.resources
          .filter(binding => binding.entity.service_instance_guid === instance.metadata.guid)
          .map(binding => appsMap[binding.entity.app_guid] || "Unknown")
          .join(', '); 

        return {
          id: instance.metadata.guid,
          serviceID: serviceID,
          serviceName: servicesMap[serviceID] || "Unknown",
          boundApps: boundApps, 
        };
      });
    } catch (error) {
      console.error("Error fetching service instances:", error);
      return [];
    }
  });

  this.on("READ", Apps, async () => {
    try {
      const apps = JSON.parse(execSync("cf curl /v2/apps").toString());
      return apps.resources.map(app => ({
        id: app.metadata.guid,
        name: app.entity.name,
        state: app.entity.state,
        instances: app.entity.instances,
        memory: app.entity.memory,
        disk: app.entity.disk_quota,
        urls: app.entity.routes_url,
      }));
    } catch (error) {
      console.error("Error fetching apps:", error);
      return [];
    }
  });

  this.on("READ", ServiceBindings, async () => {
    try {
      const serviceBindings = JSON.parse(execSync("cf curl /v2/service_bindings").toString());
      const serviceInstances = JSON.parse(execSync("cf curl /v2/service_instances").toString());
      const serviceInstancesMap = serviceInstances.resources.reduce((map, instance) => {
        map[instance.metadata.guid] = instance.entity.service_guid; // Map instance ID to service ID
        return map;
      }, {});
      const services = JSON.parse(execSync("cf curl /v2/services").toString());
      const servicesMap = services.resources.reduce((map, service) => {
        map[service.metadata.guid] = service.entity.label; // Map service ID to service name
        return map;
      }, {});
      const apps = JSON.parse(execSync("cf curl /v2/apps").toString());
      const appsMap = apps.resources.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name; // Map app ID to app name
        return map;
      }, {});

      return serviceBindings.resources.map(serviceBinding => {
        const serviceID = serviceInstancesMap[serviceBinding.entity.service_instance_guid];
        return {
          id: serviceBinding.metadata.guid,
          appID: serviceBinding.entity.app_guid,
          appName: appsMap[serviceBinding.entity.app_guid] || "Unknown",
          serviceInstanceID: serviceBinding.entity.service_instance_guid,
          serviceName: servicesMap[serviceID] || "Unknown",
        };
      });
    } catch (error) {
      console.error("Error fetching service bindings:", error);
      return [];
    }
  });
});
