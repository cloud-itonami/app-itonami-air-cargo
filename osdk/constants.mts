export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-cargo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-cargo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aircargooperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirCargo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Cargo Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for air cargo booking, waybill issuance, ULD allocation, security reporting, and shipment tracking across the itonami air-cargo appview edge." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "airCargoOperationsToRepositoryAnchor",
    "fromObject": "CargoBooking",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "airCargoOperationsToCanonicalParent",
    "fromObject": "CargoBooking",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/air-cargo-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CargoBooking": "entityId",
  "AirWaybill": "entityId",
  "UldAllocation": "entityId",
  "SecurityReport": "entityId",
  "ShipmentTracking": "entityId",
  "CargoAcceptance": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-cargo-booking": {
    "objectType": "CargoBooking",
    "primaryKey": "entityId"
  },
  "issue-air-waybill": {
    "objectType": "AirWaybill",
    "primaryKey": "entityId"
  },
  "allocate-uld-to-flight": {
    "objectType": "UldAllocation",
    "primaryKey": "entityId"
  },
  "file-security-report": {
    "objectType": "SecurityReport",
    "primaryKey": "entityId"
  },
  "record-tracking-event": {
    "objectType": "ShipmentTracking",
    "primaryKey": "entityId"
  },
  "accept-cargo-shipment": {
    "objectType": "CargoAcceptance",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
