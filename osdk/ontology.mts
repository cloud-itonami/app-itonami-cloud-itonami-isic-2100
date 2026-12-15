import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2100 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objManufacturingBatch = defineObject({
  apiName: "ManufacturingBatch",
  displayName: "Manufacturing Batch",
  pluralDisplayName: "Manufacturing Batchs",
  description: "A pharmaceutical production batch tracked through the full lifecycle from raw material intake to release decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    productSku: str(),
    dosageForm: str(),
    plannedQuantity: int(),
    actualYield: dbl(),
    productionStart: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGmpComplianceRecord = defineObject({
  apiName: "GmpComplianceRecord",
  displayName: "GMP Compliance Record",
  pluralDisplayName: "GMP Compliance Records",
  description: "A Good Manufacturing Practice compliance check tied to a specific jurisdictional pharmacopoeia specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkId: str(),
    jurisdiction: str(),
    pharmacopoeiaEdition: str(),
    specBasis: str(),
    checkTimestamp: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviationReport = defineObject({
  apiName: "DeviationReport",
  displayName: "Deviation Report",
  pluralDisplayName: "Deviation Reports",
  description: "A documented deviation from GMP or process specification requiring investigation and corrective action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviationId: str(),
    severity: str(),
    description: str(),
    detectedAt: ts(),
    rootCause: str(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleaseChecklist = defineObject({
  apiName: "ReleaseChecklist",
  displayName: "Release Checklist",
  pluralDisplayName: "Release Checklists",
  description: "A structured checklist governing whether a manufacturing batch is approved for market release.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checklistId: str(),
    totalItems: int(),
    passedItems: int(),
    reviewerName: str(),
    reviewTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPharmaAdvisorSession = defineObject({
  apiName: "PharmaAdvisorSession",
  displayName: "Pharma Advisor Session",
  pluralDisplayName: "Pharma Advisor Sessions",
  description: "An LLM advisor session that drafts batch-record assembly, citation checks, and deviation summaries under governor oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionId: str(),
    modelVersion: str(),
    startedAt: ts(),
    endedAt: ts(),
    draftCount: int(),
    governorApprovalRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingGovernorPolicy = defineObject({
  apiName: "ManufacturingGovernorPolicy",
  displayName: "Manufacturing Governor Policy",
  pluralDisplayName: "Manufacturing Governor Policys",
  description: "The independent governance policy that gates every action proposed by the pharma advisor, enforcing strictest safety posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyId: str(),
    policyName: str(),
    enforcementLevel: str(),
    isActive: bool(),
    lastModified: ts(),
    version: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasComplianceRecord = defineLink({
  apiName: "batchHasComplianceRecord",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "complianceRecords",
      displayName: "complianceRecords",
      pluralDisplayName: "complianceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGmpComplianceRecord,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasDeviationReport = defineLink({
  apiName: "batchHasDeviationReport",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "deviationReports",
      displayName: "deviationReports",
      pluralDisplayName: "deviationReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviationReport,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasReleaseChecklist = defineLink({
  apiName: "batchHasReleaseChecklist",
  one: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "releaseChecklists",
      displayName: "releaseChecklists",
      pluralDisplayName: "releaseChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseChecklist,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorSessionProducedDraftFor = defineLink({
  apiName: "advisorSessionProducedDraftFor",
  one: {
    object: objPharmaAdvisorSession,
    metadata: {
      apiName: "draftedBatches",
      displayName: "draftedBatches",
      pluralDisplayName: "draftedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingBatch,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorPolicyGatesAdvisorSession = defineLink({
  apiName: "governorPolicyGatesAdvisorSession",
  one: {
    object: objManufacturingGovernorPolicy,
    metadata: {
      apiName: "governedSessions",
      displayName: "governedSessions",
      pluralDisplayName: "governedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPharmaAdvisorSession,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateBatchProduction = defineCreateObjectAction({
  objectType: objManufacturingBatch,
  apiName: "initiate-batch-production",
  displayName: "Initiate Batch Production",
  description: "Creates a new manufacturing batch record and sets production start timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productSku: reqStr(),
    dosageForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGmpComplianceCheck = defineCreateObjectAction({
  objectType: objGmpComplianceRecord,
  apiName: "submit-gmp-compliance-check",
  displayName: "Submit GMP Compliance Check",
  description: "Records a GMP compliance verification against a jurisdictional pharmacopoeia specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkId: reqStr(),
    jurisdiction: reqStr(),
    pharmacopoeiaEdition: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileDeviationReport = defineCreateObjectAction({
  objectType: objDeviationReport,
  apiName: "file-deviation-report",
  displayName: "File Deviation Report",
  description: "Documents a GMP or process deviation requiring investigation and CAPA.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviationId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveBatchRelease = defineCreateObjectAction({
  objectType: objReleaseChecklist,
  apiName: "approve-batch-release",
  displayName: "Approve Batch Release",
  description: "Completes the release checklist and marks the batch as approved for market distribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checklistId: reqStr(),
    totalItems: reqInt(),
    passedItems: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objManufacturingGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Enables a governance policy to gate advisor session actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyId: reqStr(),
    policyName: reqStr(),
    enforcementLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
