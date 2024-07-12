const cds = require('@sap/cds');
const { execSync } = require('child_process');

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
  const {
    Services,
    ServiceInstances,
    Apps,
    ServiceBindings,
    ServicePlan,
    Spaces,
  } = this.entities;

  const serviceNameMappings = require('./serviceNameMapping');

  // Connect to the Cloud Foundry service
  const cfApi = await cds.connect.to('CF');

  this.on('READ', Services, async () => {
    try {
      // const services = await cfApi.get('/v2/services');
      // const serviceInstances = await cfApi.get('/v2/service_instances');
      // const serviceBindings = await cfApi.get('/v2/service_bindings');
      // const apps = await cfApi.get('/v2/apps');

      let serviceInstances = [];
      let serviceBindings = [];
      let services = [];
      let apps = [];
      let nextUrl = null;

      // Fetch all service instances regardless of pagination
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_instances');
        serviceInstances = serviceInstances.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_bindings');
        serviceBindings = serviceBindings.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/services');
        services = services.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/apps');
        apps = apps.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      const appsMap = apps.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      const servicesMap = services.reduce((map, service) => {
        const serviceId = service.metadata.guid;
        map[serviceId] = {
          ID: serviceId,
          name: service.entity.label,
          service: service.entity.service_plans_url,
          plan: service.entity.description,
          instances: [],
        };
        return map;
      }, {});

      serviceInstances.forEach((instance) => {
        const serviceId = instance.entity.service_guid;
        if (servicesMap[serviceId]) {
          const boundApps = serviceBindings
            .filter(
              (binding) =>
                binding.entity.service_instance_guid === instance.metadata.guid
            )
            .map((binding) => appsMap[binding.entity.app_guid] || 'Unknown')
            .join(', ');

          servicesMap[serviceId].instances.push({
            ID: instance.metadata.guid,
            serviceID: serviceId,
            serviceName: servicesMap[serviceId].name,
            boundApps: boundApps,
          });
        }
      });

      return Object.values(servicesMap);
    } catch (error) {
      console.error('Error fetching services:', error);
      return [];
    }
  });

  this.on('READ', ServiceInstances, async () => {
    try {
      let serviceInstances = [];
      let serviceBindings = [];
      let services = [];
      let apps = [];
      let nextUrl = null;

      do {
        const response = await cfApi.get(nextUrl || '/v2/service_instances');
        serviceInstances = serviceInstances.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_bindings');
        serviceBindings = serviceBindings.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/services');
        services = services.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/apps');
        apps = apps.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      const servicesMap = services.reduce((map, service) => {
        map[service.metadata.guid] = service.entity.label;
        return map;
      }, {});

      const appsMap = apps.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      return serviceInstances.map((instance) => {
        const serviceID = instance.entity.service_guid;
        const boundApps = serviceBindings
          .filter(
            (binding) =>
              binding.entity.service_instance_guid === instance.metadata.guid
          )
          .map((binding) => appsMap[binding.entity.app_guid] || 'Unknown')
          .join(', ');

        return {
          ID: instance.metadata.guid,
          serviceID: serviceID,
          serviceName: servicesMap[serviceID] || 'Unknown',
          serviceType: instance.entity.type,
          servicePlanID: instance.entity.service_plan_guid,
          serviceSpaceID: instance.entity.space_guid,
          boundApps: boundApps,
        };
      });
    } catch (error) {
      console.error('Error fetching service instances:', error);
      return [];
    }
  });

  this.on('READ', ServicePlan, async () => {
    try {
      //const servicePlans = await cfApi.get('/v2/service_plans');
      //const serviceInstances = await cfApi.get('/v2/service_instances');

      let serviceInstances = [];
      let servicePlans = [];
      let nextUrl = null;

      do {
        const response = await cfApi.get(nextUrl || '/v2/service_instances');
        serviceInstances = serviceInstances.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_plans');
        servicePlans = servicePlans.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      const planMap = servicePlans.reduce((map, plan) => {
        const boundServiceInstances = serviceInstances
          .filter(
            (instance) =>
              instance.entity.service_plan_guid === plan.metadata.guid
          )
          .map((instance) => ({
            ID: instance.metadata.guid,
            serviceID: instance.entity.service_guid,
            serviceName: instance.entity.name,
            serviceType: instance.entity.type,
            servicePlanID: instance.entity.service_plan_guid,
            serviceSpaceID: instance.entity.space_guid,
          }));

        map[plan.metadata.guid] = {
          ID: plan.metadata.guid,
          name: plan.entity.name,
          free: plan.entity.free,
          instances: boundServiceInstances,
        };
        return map;
      }, {});

      return Object.values(planMap);
    } catch (error) {
      console.error('Error fetching service plans:', error);
      return [];
    }
  });

  this.on('READ', Spaces, async () => {
    try {
      //const spacesResponse = await cfApi.get('/v2/spaces');
      let spacesResponse = [];
      let nextUrl = null;

      // Fetch all spaces regardless of pagination
      do {
        const response = await cfApi.get(nextUrl || '/v2/spaces');
        spacesResponse = spacesResponse.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      const orgPromises = spacesResponse.map((space) =>
        cfApi.get(`/v2/organizations/${space.entity.organization_guid}`)
      );
      const organizations = await Promise.all(orgPromises);

      const orgMap = organizations.reduce((map, org) => {
        map[org.metadata.guid] = org.entity.name;
        return map;
      }, {});

      const appPromises = spacesResponse.map((space) =>
        cfApi.get(`/v2/spaces/${space.metadata.guid}/apps`)
      );
      const applications = await Promise.all(appPromises);

      const spaces = spacesResponse.map((space, index) => ({
        ID: space.metadata.guid,
        name: space.entity.name,
        organization: orgMap[space.entity.organization_guid],
        applications: applications[index].resources.map((app) => ({
          guid: app.metadata.guid,
          name: app.entity.name,
        })),
      }));

      return spaces;
    } catch (error) {
      console.error('Error fetching spaces and related data:', error);
      return [];
    }
  });

  this.on('READ', Apps, async () => {
    try {
      let apps = [];
      let services = [];
      let serviceBindings = [];
      let serviceInstances = [];
      let servicePlans = [];
      let nextUrl = null;

      do {
        const response = await cfApi.get(nextUrl || '/v2/apps');
        apps = apps.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/services');
        services = services.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_bindings');
        serviceBindings = serviceBindings.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_instances');
        serviceInstances = serviceInstances.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_plans');
        servicePlans = servicePlans.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      // Map service plans
      const servicePlansMap = servicePlans.reduce((map, plan) => {
        map[plan.metadata.guid] = {
          servicePlanID: plan.metadata.guid,
          servicePlanName: plan.entity.name,
          isFree: plan.entity.free,
        };
        return map;
      }, {});

      // Map technical service names to service ID
      const serviceNamesMap = services.reduce((map, service) => {
        map[service.metadata.guid] = service.entity.label;
        return map;
      }, {});

      // Map service instances with service plans and service names
      const serviceInstancesMap = serviceInstances.reduce((map, instance) => {
        const servicePlanInfo = servicePlans
          .filter(
            (plan) => plan.metadata.guid === instance.entity.service_plan_guid
          )
          .map((plan) => ({
            ID: plan.metadata.guid,
            ...servicePlansMap[plan.metadata.guid],
          }));

        // Map technical names to official display names, but because we dont see all possible services in out market place, we assign the technical names to the ones we don't have access to
        const technicalServiceName =
          serviceNamesMap[instance.entity.service_guid];
        const officialServiceName =
          serviceNameMappings[technicalServiceName] || technicalServiceName;
        map[instance.metadata.guid] = {
          serviceInstanceName: instance.entity.name,
          serviceID: instance.entity.service_guid,
          serviceName: officialServiceName,
          //serviceName: serviceNamesMap[instance.entity.service_guid],
          serviceType: instance.entity.type,
          serviceSpaceID: instance.entity.space_guid,
          servicePlanID: servicePlanInfo,
        };
        return map;
      }, {});

      // Map apps with bound service instances
      const appsMap = apps.reduce((map, app) => {
        const boundServiceInstances = serviceBindings
          .filter((binding) => binding.entity.app_guid === app.metadata.guid)
          .map((binding) => ({
            ID: binding.entity.service_instance_guid,
            ...serviceInstancesMap[binding.entity.service_instance_guid],
          }));

        map[app.metadata.guid] = {
          ID: app.metadata.guid,
          name: app.entity.name,
          state: app.entity.state,
          instances: app.entity.instances,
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
      console.error('Error fetching apps:', error);
      return [];
    }
  });

  this.on('READ', ServiceBindings, async () => {
    try {
      // const serviceBindings = await cfApi.get('/v2/service_bindings');
      // const serviceInstances = await cfApi.get('/v2/service_instances');
      // const services = await cfApi.get('/v2/services');
      // const apps = await cfApi.get('/v2/apps');

      let apps = [];
      let services = [];
      let serviceBindings = [];
      let serviceInstances = [];
      let nextUrl = null;

      do {
        const response = await cfApi.get(nextUrl || '/v2/apps');
        apps = apps.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/services');
        services = services.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_bindings');
        serviceBindings = serviceBindings.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      nextUrl = null;
      do {
        const response = await cfApi.get(nextUrl || '/v2/service_instances');
        serviceInstances = serviceInstances.concat(response.resources);
        nextUrl = response.next_url;
      } while (nextUrl);

      const serviceInstancesMap = serviceInstances.reduce((map, instance) => {
        map[instance.metadata.guid] = instance.entity.service_guid;
        return map;
      }, {});

      const servicesMap = services.reduce((map, service) => {
        map[service.metadata.guid] = service.entity.label;
        return map;
      }, {});

      const appsMap = apps.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      return serviceBindings.map((serviceBinding) => {
        const serviceID =
          serviceInstancesMap[serviceBinding.entity.service_instance_guid];
        return {
          ID: serviceBinding.metadata.guid,
          appID: serviceBinding.entity.app_guid,
          appName: appsMap[serviceBinding.entity.app_guid] || 'Unknown',
          serviceInstanceID: serviceBinding.entity.service_instance_guid,
          serviceName: servicesMap[serviceID] || 'Unknown',
        };
      });
    } catch (error) {
      console.error('Error fetching service bindings:', error);
      return [];
    }
  });
});
