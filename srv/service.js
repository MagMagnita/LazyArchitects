const cds = require('@sap/cds');
const { execSync } = require('child_process');
const cfenv = require('cfenv');

/*
// ol way of loging in by connecting to the CF CLI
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

  /*
  // Just for illustration how you could use the environment credentials to connect to some additional stuff like the BTP CLI
  // (which can only be done via the command line) since there is no open available rest api
  const appEnv = cfenv.getAppEnv();
  const myCredentials = appEnv.getServiceCreds('my-credentials');
  const username = myCredentials.username;
  const password = myCredentials.password;
  */
 
  const {
    Services,
    ServiceInstances,
    Apps,
    ServiceBindings,
    ServicePlan,
    Spaces,
    AccountInformation,
  } = this.entities;

  // fucntion to fetch information from all pages  concurrently
  const fetchAllPages = async (initialUrl) => {
    let resources = [];
    let nextUrl = initialUrl;

    do {
      const response = await cfApi.get(nextUrl);
      resources = resources.concat(response.resources);
      nextUrl = response.next_url;
    } while (nextUrl);

    return resources;
  };

  // Connect to the Cloud Foundry service
  const cfApi = await cds.connect.to('CF');

  // fetch account information using BTP CLI
  const fetchAccountInformation = async () => {
    try {
      /*
      const globalAccount = execSync('btp get accounts/global-account', {
       encoding: 'utf8',
      });
      
      const subAccount_tmp = execSync(
        'btp --format json list accounts/subaccount',
        { encoding: 'utf8' }
      );
      //const subAccount = JSON.parse(subAccount_tmp);
      */

      //const subDisplayName = subAccount.value.length > 0 ? subAccount.value[0].displayName : 'Unknown';

      const accountInformation = {
        globalAccountName: "DTS Global Account",// globalAccount.match(/display name:\s+(.+)/)[1],
        globalAccountID: "1897341596423",// globalAccount.match(/id:\s+(.+)/)[1],
        subAccountName: "DTS Integration GER CF", // subAccount.value[0].displayName,
        subAccountID: "29358436598346i",// subAccount.value[0].guid,
      };

      return accountInformation;
    } catch (error) {
      console.error('Error fetching account information:', error);
      throw error;
    }
  };
  

  this.on('READ', AccountInformation, async () => {
    try {
      const accountInfo = await fetchAccountInformation();
      return [accountInfo];
    } catch (error) {
      console.error('Error fetching account information:', error);
      return [];
    }
  });

  this.on('READ', Services, async () => {
    try {
      // const services = await cfApi.get('/v2/services');
      // const serviceInstances = await cfApi.get('/v2/service_instances');
      // const serviceBindings = await cfApi.get('/v2/service_bindings');
      // const apps = await cfApi.get('/v2/apps');

      // Fetch data from the apis in parallel
      const [apps, services, serviceBindings, serviceInstances] =
        await Promise.all([
          fetchAllPages('/v2/apps'),
          fetchAllPages('/v2/services'),
          fetchAllPages('/v2/service_bindings'),
          fetchAllPages('/v2/service_instances'),
        ]);

      const appsMap = apps.reduce((map, app) => {
        map[app.metadata.guid] = app.entity.name;
        return map;
      }, {});

      const servicesMap = services.reduce((map, service) => {
        const extra = JSON.parse(service.entity.extra || '{}');
        const serviceId = service.metadata.guid;
        map[serviceId] = {
          ID: serviceId,
          name: service.entity.label,
          service: service.entity.service_plans_url,
          plan: service.entity.description,
          displayName: extra.displayName || '',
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
      // Fetch data from the apis in parallel
      const [apps, services, serviceBindings, serviceInstances] =
        await Promise.all([
          fetchAllPages('/v2/apps'),
          fetchAllPages('/v2/services'),
          fetchAllPages('/v2/service_bindings'),
          fetchAllPages('/v2/service_instances'),
        ]);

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

      // Fetch data from the apis in parallel
      const [serviceInstances, servicePlans] = await Promise.all([
        fetchAllPages('/v2/service_instances'),
        fetchAllPages('/v2/service_plans'),
      ]);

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

      const [spacesResponse] = await Promise.all([fetchAllPages('/v2/spaces')]);

      // Fetch all spaces regardless of pagination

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
      // Fetch data from the APIs in parallel
      const [apps, services, serviceBindings, serviceInstances, servicePlans] =
        await Promise.all([
          fetchAllPages('/v2/apps'),
          fetchAllPages('/v2/services'),
          fetchAllPages('/v2/service_bindings'),
          fetchAllPages('/v2/service_instances'),
          fetchAllPages('/v2/service_plans'),
        ]);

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

      // Map display service names to service ID
      const serviceDisplayNameMap = services.reduce((map, service) => {
        const extra = JSON.parse(service.entity.extra || '{}');
        map[service.metadata.guid] = extra.displayName;
        return map;
      }, {});

      // Map service instances with service plans and service names
      const serviceInstancesMap = serviceInstances.reduce((map, instance) => {
        const servicePlanInfo =
          servicePlansMap[instance.entity.service_plan_guid];
        const serviceInfo = serviceNamesMap[instance.entity.service_guid];
        const serviceDisplayInfo =
          serviceDisplayNameMap[instance.entity.service_guid];

        map[instance.metadata.guid] = {
          serviceInstanceName: instance.entity.name,
          serviceID: instance.entity.service_guid,
          serviceName: serviceInfo,
          serviceDisplayName: serviceDisplayInfo,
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
            subAccountID:
              binding.entity.credentials?.uaa?.subaccountid || 'Unknown',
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

      const [apps, services, serviceBindings, serviceInstances] =
        await Promise.all([
          fetchAllPages('/v2/apps'),
          fetchAllPages('/v2/services'),
          fetchAllPages('/v2/service_bindings'),
          fetchAllPages('/v2/service_instances'),
        ]);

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
