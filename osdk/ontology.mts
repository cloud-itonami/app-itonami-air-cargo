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
  description: "Common governed interface for cloud-itonami/app-itonami-air-cargo under ADR-2608130100 and ADR-0093.",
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

export const objCargoBooking = defineObject({
  apiName: "CargoBooking",
  displayName: "Cargo Booking",
  pluralDisplayName: "Cargo Bookings",
  description: "A reservation of air freight capacity for a shipment, created via the createCargoBooking capability.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    shipperName: str(),
    consigneeName: str(),
    originAirportCode: str(),
    destinationAirportCode: str(),
    grossWeightKg: dbl(),
    pieceCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirWaybill = defineObject({
  apiName: "AirWaybill",
  displayName: "Air Waybill",
  pluralDisplayName: "Air Waybills",
  description: "An AWB document issued for a cargo shipment, serving as the contract of carriage and tracking reference.",
  primaryKeyPropertyApiName: "awbNumber",
  titlePropertyApiName: "awbNumber",
  implementsInterfaces: interfaceMapping,
  properties: {
    awbNumber: str(),
    carrierCode: str(),
    issueTimestamp: ts(),
    totalChargesYen: dbl(),
    isMaster: bool(),
    routingStatus: str(),
    bookingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUldAllocation = defineObject({
  apiName: "UldAllocation",
  displayName: "ULD Allocation",
  pluralDisplayName: "ULD Allocations",
  description: "An allocation record assigning a Unit Load Device to a flight for cargo loading.",
  primaryKeyPropertyApiName: "allocationId",
  titlePropertyApiName: "allocationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    allocationId: str(),
    uldNumber: str(),
    uldType: str(),
    flightNumber: str(),
    maxPayloadKg: dbl(),
    loadedWeightKg: dbl(),
    allocationTimestamp: ts(),
    awbNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentTracking = defineObject({
  apiName: "ShipmentTracking",
  displayName: "Shipment Tracking",
  pluralDisplayName: "Shipment Trackings",
  description: "A tracking event record for a cargo shipment, updated as the shipment progresses through the network.",
  primaryKeyPropertyApiName: "trackingEventId",
  titlePropertyApiName: "trackingEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    trackingEventId: str(),
    awbNumber: str(),
    eventCode: str(),
    eventLocation: str(),
    eventTimestamp: ts(),
    isException: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityReport = defineObject({
  apiName: "SecurityReport",
  displayName: "Security Report",
  pluralDisplayName: "Security Reports",
  description: "A regulatory security report filed for cargo shipments in accordance with aviation security requirements.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    reportType: str(),
    submittingEntity: str(),
    submissionTimestamp: ts(),
    isApproved: bool(),
    relatedAwbNumbers: str(),
    awbNumber: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCargoAcceptance = defineObject({
  apiName: "CargoAcceptance",
  displayName: "Cargo Acceptance",
  pluralDisplayName: "Cargo Acceptances",
  description: "An acceptance record confirming that cargo has been physically received and checked in at the airport facility.",
  primaryKeyPropertyApiName: "acceptanceId",
  titlePropertyApiName: "acceptanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    acceptanceId: str(),
    awbNumber: str(),
    acceptanceTimestamp: ts(),
    facilityCode: str(),
    pieceCountVerified: int(),
    weightVerifiedKg: dbl(),
    hasDiscrepancy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBookingHasWaybill = defineLink({
  apiName: "bookingHasWaybill",
  one: {
    object: objCargoBooking,
    metadata: {
      apiName: "waybills",
      displayName: "waybills",
      pluralDisplayName: "waybills",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirWaybill,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkWaybillHasTracking = defineLink({
  apiName: "waybillHasTracking",
  one: {
    object: objAirWaybill,
    metadata: {
      apiName: "trackingEvents",
      displayName: "trackingEvents",
      pluralDisplayName: "trackingEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentTracking,
    metadata: {
      apiName: "waybill",
      displayName: "waybill",
      pluralDisplayName: "waybill",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "awbNumber",
});

export const linkWaybillHasUldAllocation = defineLink({
  apiName: "waybillHasUldAllocation",
  one: {
    object: objAirWaybill,
    metadata: {
      apiName: "uldAllocations",
      displayName: "uldAllocations",
      pluralDisplayName: "uldAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUldAllocation,
    metadata: {
      apiName: "waybill",
      displayName: "waybill",
      pluralDisplayName: "waybill",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "awbNumber",
});

export const linkWaybillHasSecurityReport = defineLink({
  apiName: "waybillHasSecurityReport",
  one: {
    object: objAirWaybill,
    metadata: {
      apiName: "securityReports",
      displayName: "securityReports",
      pluralDisplayName: "securityReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityReport,
    metadata: {
      apiName: "waybill",
      displayName: "waybill",
      pluralDisplayName: "waybill",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "awbNumber",
});

export const linkWaybillHasAcceptance = defineLink({
  apiName: "waybillHasAcceptance",
  one: {
    object: objAirWaybill,
    metadata: {
      apiName: "acceptances",
      displayName: "acceptances",
      pluralDisplayName: "acceptances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCargoAcceptance,
    metadata: {
      apiName: "waybill",
      displayName: "waybill",
      pluralDisplayName: "waybill",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "awbNumber",
});

export const actionCreateCargoBooking = defineCreateObjectAction({
  objectType: objCargoBooking,
  apiName: "create-cargo-booking",
  displayName: "Create Cargo Booking",
  description: "Creates a new cargo booking record with origin/destination airports, weight, and piece count. Mirrors the createCargoBooking capability exposed in APP_CAPABILITIES.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    shipperName: reqStr(),
    consigneeName: reqStr(),
    originAirportCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueAirWaybill = defineCreateObjectAction({
  objectType: objAirWaybill,
  apiName: "issue-air-waybill",
  displayName: "Issue Air Waybill",
  description: "Issues a new AWB for a confirmed booking, assigning a carrier code and computing total charges. Mirrors the issueAirWaybill capability.",
  status: "active",
  parameterConfiguration: {
    awbNumber: reqStr(),
    carrierCode: reqStr(),
    issueTimestamp: reqTs(),
    totalChargesYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcceptCargoShipment = defineCreateObjectAction({
  objectType: objCargoAcceptance,
  apiName: "accept-cargo-shipment",
  displayName: "Accept Cargo Shipment",
  description: "Records physical acceptance of cargo at the airport facility, verifying piece count and weight against the AWB. Mirrors the acceptCargo capability.",
  status: "active",
  parameterConfiguration: {
    acceptanceId: reqStr(),
    awbNumber: reqStr(),
    acceptanceTimestamp: reqTs(),
    facilityCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateUldToFlight = defineCreateObjectAction({
  objectType: objUldAllocation,
  apiName: "allocate-uld-to-flight",
  displayName: "Allocate ULD to Flight",
  description: "Assigns a Unit Load Device to a specific flight number and records the maximum payload capacity.",
  status: "active",
  parameterConfiguration: {
    allocationId: reqStr(),
    uldNumber: reqStr(),
    uldType: reqStr(),
    flightNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileSecurityReport = defineCreateObjectAction({
  objectType: objSecurityReport,
  apiName: "file-security-report",
  displayName: "File Security Report",
  description: "Submits a regulatory security report (RAC, HAZMAT, or LPM) linked to one or more AWB numbers.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    reportType: reqStr(),
    submittingEntity: reqStr(),
    submissionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTrackingEvent = defineCreateObjectAction({
  objectType: objShipmentTracking,
  apiName: "record-tracking-event",
  displayName: "Record Tracking Event",
  description: "Appends a new IATA-coded tracking event to an existing AWB's shipment history.",
  status: "active",
  parameterConfiguration: {
    trackingEventId: reqStr(),
    awbNumber: reqStr(),
    eventCode: reqStr(),
    eventLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
