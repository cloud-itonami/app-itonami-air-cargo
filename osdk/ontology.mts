import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCargoBooking = defineObject({
  apiName: "CargoBooking",
  displayName: "Cargo Booking",
  pluralDisplayName: "Cargo Bookings",
  description: "A booking record for air cargo transport, capturing shipper and consignee details, cargo description, and scheduled flight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingReference: str(),
    shipperName: str(),
    consigneeName: str(),
    cargoDescription: str(),
    grossWeightKg: dbl(),
    pieceCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAirWaybill = defineObject({
  apiName: "AirWaybill",
  displayName: "Air Waybill",
  pluralDisplayName: "Air Waybills",
  description: "An air waybill (AWB) document that serves as the contract of carriage and receipt for an air cargo shipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    awbNumber: str(),
    issuingCarrierCode: str(),
    issueTimestamp: ts(),
    totalChargedWeightKg: dbl(),
    isMasterWaybill: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUldAllocation = defineObject({
  apiName: "UldAllocation",
  displayName: "ULD Allocation",
  pluralDisplayName: "ULD Allocations",
  description: "An allocation record assigning a Unit Load Device (ULD) to a specific flight for cargo consolidation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    uldId: str(),
    flightNumber: str(),
    maxPayloadKg: dbl(),
    allocatedWeightKg: dbl(),
    allocationTimestamp: ts(),
    isContaminated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityReport = defineObject({
  apiName: "SecurityReport",
  displayName: "Security Report",
  pluralDisplayName: "Security Reports",
  description: "A regulatory security report filed for cargo shipments, covering known-good supply chain verification and restricted items screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportReference: str(),
    filingTimestamp: ts(),
    riskAssessmentScore: dbl(),
    isRestrictedItemsDetected: bool(),
    reviewerId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentTracking = defineObject({
  apiName: "ShipmentTracking",
  displayName: "Shipment Tracking",
  pluralDisplayName: "Shipment Trackings",
  description: "A tracking event record capturing the status and location of a cargo shipment at a given point in its journey.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    locationCode: str(),
    eventTimestamp: ts(),
    isMilestone: bool(),
    statusMessage: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCargoAcceptance = defineObject({
  apiName: "CargoAcceptance",
  displayName: "Cargo Acceptance",
  pluralDisplayName: "Cargo Acceptances",
  description: "An acceptance record confirming that cargo has been received and checked in at the carrier facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    acceptanceReference: str(),
    acceptanceTimestamp: ts(),
    pieceCountVerified: int(),
    weightVerifiedKg: dbl(),
    isDiscrepancyFlagged: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
});

export const linkBookingHasSecurityReport = defineLink({
  apiName: "bookingHasSecurityReport",
  one: {
    object: objCargoBooking,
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
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWaybillHasTrackingEvents = defineLink({
  apiName: "waybillHasTrackingEvents",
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
  manyForeignKeyProperty: "entityId",
});

export const linkBookingHasAcceptance = defineLink({
  apiName: "bookingHasAcceptance",
  one: {
    object: objCargoBooking,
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
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airCargoOperationsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airCargoOperationsGovernedRecords",
      displayName: "airCargoOperationsGovernedRecords",
      pluralDisplayName: "airCargoOperationsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCargoBooking,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "airCargoOperationsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airCargoOperationsDomainItems",
      displayName: "airCargoOperationsDomainItems",
      pluralDisplayName: "airCargoOperationsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCargoBooking,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateCargoBooking = defineCreateObjectAction({
  objectType: objCargoBooking,
  apiName: "create-cargo-booking",
  displayName: "Create Cargo Booking",
  description: "Creates a new cargo booking record with shipper, consignee, and cargo details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingReference: reqStr(),
    shipperName: reqStr(),
    consigneeName: reqStr(),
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
  description: "Issues a new air waybill linked to an existing cargo booking, generating the AWB number and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    awbNumber: reqStr(),
    issuingCarrierCode: reqStr(),
    issueTimestamp: reqTs(),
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
  description: "Allocates a Unit Load Device to a specific flight, recording payload capacity and allocated weight.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    uldId: reqStr(),
    flightNumber: reqStr(),
    maxPayloadKg: reqDbl(),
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
  description: "Files a security report for a cargo booking, including risk assessment and restricted items screening results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportReference: reqStr(),
    filingTimestamp: reqTs(),
    riskAssessmentScore: reqDbl(),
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
  description: "Records a new tracking event for a shipment, capturing location, status, and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    locationCode: reqStr(),
    eventTimestamp: reqTs(),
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
  description: "Accepts and checks in cargo at the carrier facility, verifying piece count and weight against the booking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    acceptanceReference: reqStr(),
    acceptanceTimestamp: reqTs(),
    pieceCountVerified: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
