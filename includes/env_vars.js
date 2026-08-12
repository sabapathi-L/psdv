// includes/glb_env.js

const projectConfig = {
    projectName: "fy23-asc-addg-dataverse",
};

// Centralized Environment Variables & Constants

// High-date / Infinity timestamp used to denote active records in SCD Type 2
const glb_max_vld_to_ts = "CAST('9999-12-31 00:00:00' AS TIMESTAMP)";

// Default valid-from timestamp expression for current execution load
const glb_vld_fm_ts = "CURRENT_TIMESTAMP()";

// Other global variables used in your framework
const glb_null_replace = "NULL_REPLACED";
const glb_labels = {
    environment: "dev",
    managed_by: "dataform"
};

// 1. Centralized Dataset Mapping Object
const datasets = {
  source: "B5_PSDV_SOURCE",
  staging: "B5_PSDV_STAGING",
  target: "B5_PSDV_TARGET",
  assertions: "B5_PSDV_ASSERTIONS_DATA"
};

// 2. Workspace Status Tracker
// Grabs the workspace name if running locally, otherwise defaults to production environment
const currentWorkspace = dataform.projectConfig.vars.env || "prod";

/**
 * Helper function to generate standardized descriptions/metadata for your table documentation
 * @param {string} developerName - The developer who owns the file
 * @param {string} description - The plain text table description from the STTM
 */
function getTableMetadata(developerName, description) {
  return {
    developer_owner: developerName,
    environment: currentWorkspace,
    business_description: description
  };
}

module.exports = { 
  projectConfig,
  datasets, 
  currentWorkspace,
  getTableMetadata,
  glb_max_vld_to_ts,
  glb_vld_fm_ts,
  glb_null_replace,
  glb_labels
};