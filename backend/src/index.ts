export default {
  register() {},
  async bootstrap({ strapi }) {
    // Seed a couple of tools if empty
    const tools = await strapi.entityService.findMany("api::tool.tool", { limit: 1 });
    if (!tools.length) {
      await Promise.all([
        strapi.entityService.create("api::tool.tool", {
          data: { name: "LoFi Player", category: "calm", url: "https://lofi.cafe", description: "Rustige LoFi focusmuziek" }
        }),
        strapi.entityService.create("api::tool.tool", {
          data: { name: "Breath Box", category: "calm", url: "https://www.boxbreathing.org", description: "Ademhaling 4-4-4-4" }
        })
      ]);
    }
  }
};

// import type { Core } from '@strapi/strapi';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap(/* { strapi }: { strapi: Core.Strapi } */) {},
};
