export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5819" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-581-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.specialtypublishing5819" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5819" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 5819 Specialty Publishing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for a specialty publisher producing greeting cards, calendars, and posters under the ISIC Rev.4 class 5819, with structured proposal-govern-decide oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/specialty-publishing-5819-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionRecord": "entityId",
  "DistributionSchedule": "entityId",
  "ContentConcern": "entityId",
  "GovernorDecision": "entityId",
  "ProposalLog": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-record": {
    "objectType": "ProductionRecord",
    "primaryKey": "entityId"
  },
  "schedule-production-operation": {
    "objectType": "DistributionSchedule",
    "primaryKey": "entityId"
  },
  "coordinate-distribution": {
    "objectType": "DistributionSchedule",
    "primaryKey": "entityId"
  },
  "flag-content-concern": {
    "objectType": "ContentConcern",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
