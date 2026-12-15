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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6411 under ADR-2608130100 and ADR-0093.",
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

export const objMemberBank = defineObject({
  apiName: "MemberBank",
  displayName: "Member Bank",
  pluralDisplayName: "Member Banks",
  description: "A licensed commercial or cooperative bank that participates in the central-banking system and is subject to reserve-requirement and correspondent-banking obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bankName: str(),
    jurisdictionCode: str(),
    licenseStatus: str(),
    intakeTimestamp: ts(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReserveRequirement = defineObject({
  apiName: "ReserveRequirement",
  displayName: "Reserve Requirement",
  pluralDisplayName: "Reserve Requirements",
  description: "A regulatory reserve-requirement obligation imposed on a member bank for a specific jurisdiction and reporting period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    requiredRatio: dbl(),
    effectiveDate: ts(),
    assessmentStatus: str(),
    lastReviewed: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrespondentBankingRecord = defineObject({
  apiName: "CorrespondentBankingRecord",
  displayName: "Correspondent Banking Record",
  pluralDisplayName: "Correspondent Banking Records",
  description: "A due-diligence screening record for a correspondent-banking relationship between a member bank and a foreign or domestic correspondent institution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    counterpartyName: str(),
    counterpartyJurisdiction: str(),
    screeningResult: str(),
    screeningTimestamp: ts(),
    riskScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReserveAccount = defineObject({
  apiName: "ReserveAccount",
  displayName: "Reserve Account",
  pluralDisplayName: "Reserve Accounts",
  description: "A reserve account opened by a member bank at the central bank to hold mandatory reserve balances.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountNumber: str(),
    openingDate: ts(),
    currentBalance: dbl(),
    status: str(),
    activeFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementBatch = defineObject({
  apiName: "SettlementBatch",
  displayName: "Settlement Batch",
  pluralDisplayName: "Settlement Batchs",
  description: "An interbank settlement batch containing one or more payment instructions to be cleared through the central-banking settlement system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchReference: str(),
    totalAmount: dbl(),
    instructionCount: int(),
    releaseTimestamp: ts(),
    releaseStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePolicy = defineObject({
  apiName: "GovernancePolicy",
  displayName: "Governance Policy",
  pluralDisplayName: "Governance Policys",
  description: "A governance policy document that defines the rules, thresholds, and escalation procedures managed by the central-bank reserve governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    policyCategory: str(),
    version: str(),
    effectiveDate: ts(),
    enforcementEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberBankReserveRequirement = defineLink({
  apiName: "memberBankReserveRequirement",
  one: {
    object: objMemberBank,
    metadata: {
      apiName: "reserveRequirements",
      displayName: "reserveRequirements",
      pluralDisplayName: "reserveRequirements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveRequirement,
    metadata: {
      apiName: "memberBank",
      displayName: "memberBank",
      pluralDisplayName: "memberBank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberBankCorrespondentRecord = defineLink({
  apiName: "memberBankCorrespondentRecord",
  one: {
    object: objMemberBank,
    metadata: {
      apiName: "correspondentRecords",
      displayName: "correspondentRecords",
      pluralDisplayName: "correspondentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorrespondentBankingRecord,
    metadata: {
      apiName: "memberBank",
      displayName: "memberBank",
      pluralDisplayName: "memberBank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberBankReserveAccount = defineLink({
  apiName: "memberBankReserveAccount",
  one: {
    object: objMemberBank,
    metadata: {
      apiName: "reserveAccounts",
      displayName: "reserveAccounts",
      pluralDisplayName: "reserveAccounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAccount,
    metadata: {
      apiName: "memberBank",
      displayName: "memberBank",
      pluralDisplayName: "memberBank",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReserveAccountSettlementBatch = defineLink({
  apiName: "reserveAccountSettlementBatch",
  one: {
    object: objReserveAccount,
    metadata: {
      apiName: "settlementBatches",
      displayName: "settlementBatches",
      pluralDisplayName: "settlementBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementBatch,
    metadata: {
      apiName: "reserveAccount",
      displayName: "reserveAccount",
      pluralDisplayName: "reserveAccount",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernancePolicyReserveRequirement = defineLink({
  apiName: "governancePolicyReserveRequirement",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "governedReserveRequirements",
      displayName: "governedReserveRequirements",
      pluralDisplayName: "governedReserveRequirements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveRequirement,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdmitMemberBank = defineCreateObjectAction({
  objectType: objMemberBank,
  apiName: "admit-member-bank",
  displayName: "Admit Member Bank",
  description: "Registers a new member bank into the central-banking system, validates licensing, and initiates reserve-account opening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bankName: reqStr(),
    jurisdictionCode: reqStr(),
    licenseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessReserveCompliance = defineCreateObjectAction({
  objectType: objReserveRequirement,
  apiName: "assess-reserve-compliance",
  displayName: "Assess Reserve Compliance",
  description: "Evaluates a member bank's reserve holdings against the applicable reserve requirement ratio and updates the assessment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    requiredRatio: reqDbl(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCorrespondentDiligence = defineCreateObjectAction({
  objectType: objCorrespondentBankingRecord,
  apiName: "screen-correspondent-diligence",
  displayName: "Screen Correspondent Diligence",
  description: "Triggers automated due-diligence screening for a correspondent-banking relationship and records the screening result and risk score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    counterpartyName: reqStr(),
    counterpartyJurisdiction: reqStr(),
    screeningResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenReserveAccount = defineCreateObjectAction({
  objectType: objReserveAccount,
  apiName: "open-reserve-account",
  displayName: "Open Reserve Account",
  description: "Opens a new reserve account for a member bank, assigns an account number, and sets the initial status to open.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accountNumber: reqStr(),
    openingDate: reqTs(),
    currentBalance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReleaseSettlementBatch = defineCreateObjectAction({
  objectType: objSettlementBatch,
  apiName: "release-settlement-batch",
  displayName: "Release Settlement Batch",
  description: "Releases a settlement batch for interbank clearing after verifying approval status and reserve sufficiency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchReference: reqStr(),
    totalAmount: reqDbl(),
    instructionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceGovernancePolicy = defineCreateObjectAction({
  objectType: objGovernancePolicy,
  apiName: "enforce-governance-policy",
  displayName: "Enforce Governance Policy",
  description: "Applies a governance policy to all linked reserve requirements and correspondent records, triggering automated enforcement checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    policyCategory: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
