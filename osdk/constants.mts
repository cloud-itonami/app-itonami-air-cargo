export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-cargo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-cargo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aircargooperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirCargo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air Cargo Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Thin edge ontology for air cargo operations covering booking, AWB issuance, ULD allocation, tracking, and security reporting as exposed through the app-itonami-air-cargo Cloudflare Worker." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-cargo-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CargoBooking": "bookingId",
  "AirWaybill": "awbNumber",
  "UldAllocation": "allocationId",
  "ShipmentTracking": "trackingEventId",
  "SecurityReport": "reportId",
  "CargoAcceptance": "acceptanceId"
} as const;
export const ACTION_BINDINGS = {
  "create-cargo-booking": {
    "objectType": "CargoBooking",
    "primaryKey": "bookingId"
  },
  "issue-air-waybill": {
    "objectType": "AirWaybill",
    "primaryKey": "awbNumber"
  },
  "accept-cargo-shipment": {
    "objectType": "CargoAcceptance",
    "primaryKey": "acceptanceId"
  },
  "allocate-uld-to-flight": {
    "objectType": "UldAllocation",
    "primaryKey": "allocationId"
  },
  "file-security-report": {
    "objectType": "SecurityReport",
    "primaryKey": "reportId"
  },
  "record-tracking-event": {
    "objectType": "ShipmentTracking",
    "primaryKey": "trackingEventId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
