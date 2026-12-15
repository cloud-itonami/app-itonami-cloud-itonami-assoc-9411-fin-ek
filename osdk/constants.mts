export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-fin-ek" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.finekindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411FinEk" as const;
export const ONTOLOGY_DISPLAY_NAME = "EK Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking EK (Elinkeinoelämän keskusliitto) industry self-regulatory rules, compliance obligations, and audit history aligned to ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fin-ek-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "entityId",
  "MemberOrganization": "entityId",
  "ComplianceObligation": "entityId",
  "AuditRecord": "entityId",
  "RuleRevision": "entityId",
  "SanctionEvent": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-regulatory-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "entityId"
  },
  "assign-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "record-audit-finding": {
    "objectType": "AuditRecord",
    "primaryKey": "entityId"
  },
  "publish-rule-revision": {
    "objectType": "RuleRevision",
    "primaryKey": "entityId"
  },
  "impose-sanction-event": {
    "objectType": "SanctionEvent",
    "primaryKey": "entityId"
  },
  "resolve-sanction-event": {
    "objectType": "SanctionEvent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
