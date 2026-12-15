export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6411" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-641-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.centralbankingisic6411" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6411" as const;
export const ONTOLOGY_DISPLAY_NAME = "Central Banking Reserve & Correspondent Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6411 central-banking operations covering member-bank intake, reserve-requirement assessment, correspondent-banking due diligence, reserve-account management, and interbank sett" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/central-banking-isic-6411-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberBank": "entityId",
  "ReserveRequirement": "entityId",
  "CorrespondentBankingRecord": "entityId",
  "ReserveAccount": "entityId",
  "SettlementBatch": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-member-bank": {
    "objectType": "MemberBank",
    "primaryKey": "entityId"
  },
  "assess-reserve-compliance": {
    "objectType": "ReserveRequirement",
    "primaryKey": "entityId"
  },
  "screen-correspondent-diligence": {
    "objectType": "CorrespondentBankingRecord",
    "primaryKey": "entityId"
  },
  "open-reserve-account": {
    "objectType": "ReserveAccount",
    "primaryKey": "entityId"
  },
  "release-settlement-batch": {
    "objectType": "SettlementBatch",
    "primaryKey": "entityId"
  },
  "enforce-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
