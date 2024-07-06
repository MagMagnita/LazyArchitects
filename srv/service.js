const cds = require("@sap/cds");
const { execSync } = require("child_process");

/*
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
*/


module.exports = cds.service.impl(async function () {
  const { Services, ServiceInstances, Apps, ServiceBindings } = this.entities;

  // Connect to the Cloud Foundry service
  const cfApi = await cds.connect.to("CF");

  this.on("READ", Services, async () => {
    try {
      const services = await cfApi.get("/v2/services");
      const serviceInstances = await cfApi.get("/v2/service_instances");
      const serviceBindings = await cfApi.get("/v2/service_bindings");
      const apps = await cfApi.get("/v2/apps");

      const appsMap = apps.resources.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      const servicesMap = services.resources.reduce((map, service) => {
        const serviceId = service.metadata.guid;
        map[serviceId] = {
          ID: serviceId,
          name: service.entity.label,
          service: service.entity.service_plans_url,
          plan: service.entity.description,
          instances: []
        };
        return map;
      }, {});

      serviceInstances.resources.forEach(instance => {
        const serviceId = instance.entity.service_guid;
        if (servicesMap[serviceId]) {
          const boundApps = serviceBindings.resources
            .filter(binding => binding.entity.service_instance_guid === instance.metadata.guid)
            .map(binding => appsMap[binding.entity.app_guid] || "Unknown")
            .join(', ');

          servicesMap[serviceId].instances.push({
            ID: instance.metadata.guid,
            serviceID: serviceId,
            serviceName: servicesMap[serviceId].name,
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
      const serviceInstances = await cfApi.get("/v2/service_instances");
      const serviceBindings = await cfApi.get("/v2/service_bindings");
      const services = await cfApi.get("/v2/services");
      const apps = await cfApi.get("/v2/apps");

      const servicesMap = services.resources.reduce((map, service) => {
        map[service.metadata.guid] = service.entity.label;
        return map;
      }, {});

      const appsMap = apps.resources.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      return serviceInstances.resources.map(instance => {
        const serviceID = instance.entity.service_guid;
        const boundApps = serviceBindings.resources
          .filter(binding => binding.entity.service_instance_guid === instance.metadata.guid)
          .map(binding => appsMap[binding.entity.app_guid] || "Unknown")
          .join(', ');

        return {
          ID: instance.metadata.guid,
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
      const apps = await cfApi.get("/v2/apps");
      const serviceBindings = await cfApi.get("/v2/service_bindings");
      const serviceInstances = await cfApi.get("/v2/service_instances");

      const serviceInstancesMap = serviceInstances.resources.reduce((map, instance) => {
        map[instance.metadata.guid] = {
          serviceID: instance.entity.service_guid,
          serviceName: instance.entity.name,
          serviceType: instance.entity.type,
          servicePlan: instance.entity.service_plan_guid,
          serviceSpace: instance.entity.space_guid,
        };
        return map;
      }, {});

      const appsMap = apps.resources.reduce((map, app) => {
        const boundServiceInstances = serviceBindings.resources
          .filter(binding => binding.entity.app_guid === app.metadata.guid)
          .map(binding => ({
            ID: binding.entity.service_instance_guid,
            ...serviceInstancesMap[binding.entity.service_instance_guid],
          }));

        map[app.metadata.guid] = {
          ID: app.metadata.guid,
          name: app.entity.name,
          state: app.entity.state,
          instances: app.entity.instances,
          // add packageUpdatedAt, buildpack
          packageUpdatedAt: app.entity.package_updated_at,
          buildpack: app.entity.detected_buildpack,
          memory: app.entity.memory,
          disk: app.entity.disk_quota,
          urls: app.entity.routes_url,
          services: boundServiceInstances,
        };
        return map;
      }, {});

      return Object.values(appsMap);
    } catch (error) {
      console.error("Error fetching apps:", error);
      return [];
    }
  });
  this.on("READ", ServiceBindings, async () => {
    try {
      const serviceBindings = await cfApi.get("/v2/service_bindings");
      const serviceInstances = await cfApi.get("/v2/service_instances");
      const services = await cfApi.get("/v2/services");
      const apps = await cfApi.get("/v2/apps");

      const serviceInstancesMap = serviceInstances.resources.reduce((map, instance) => {
        map[instance.metadata.guid] = instance.entity.service_guid;
        return map;
      }, {});

      const servicesMap = services.resources.reduce((map, service) => {
        map[service.metadata.guid] = service.entity.label;
        return map;
      }, {});

      const appsMap = apps.resources.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      return serviceBindings.resources.map(serviceBinding => {
        const serviceID = serviceInstancesMap[serviceBinding.entity.service_instance_guid];
        return {
          ID: serviceBinding.metadata.guid,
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
