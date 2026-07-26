'use strict';

/**
 * ui-message router
 */

const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::ui-message.ui-message');
