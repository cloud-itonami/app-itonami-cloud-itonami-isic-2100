export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2100" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-210-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pharmamanufacturingisic2100" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2100" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pharma Manufacturing Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC 2100 pharmaceutical manufacturing governance covering batch records, GMP compliance, deviation management, and release decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pharma-manufacturing-isic-2100-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ManufacturingBatch": "entityId",
  "GmpComplianceRecord": "entityId",
  "DeviationReport": "entityId",
  "ReleaseChecklist": "entityId",
  "PharmaAdvisorSession": "entityId",
  "ManufacturingGovernorPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-batch-production": {
    "objectType": "ManufacturingBatch",
    "primaryKey": "entityId"
  },
  "submit-gmp-compliance-check": {
    "objectType": "GmpComplianceRecord",
    "primaryKey": "entityId"
  },
  "file-deviation-report": {
    "objectType": "DeviationReport",
    "primaryKey": "entityId"
  },
  "approve-batch-release": {
    "objectType": "ReleaseChecklist",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "ManufacturingGovernorPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
