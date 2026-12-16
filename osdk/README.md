<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-cargo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-cargo-v1`
- **Display Name**: Air Cargo Operations Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airCargoOperationsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airCargoOperationsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CargoBooking` (PK: `entityId`) — A booking record for air cargo transport, capturing shipper and consignee details, cargo description, and scheduled flight.
- `AirWaybill` (PK: `entityId`) — An air waybill (AWB) document that serves as the contract of carriage and receipt for an air cargo shipment.
- `UldAllocation` (PK: `entityId`) — An allocation record assigning a Unit Load Device (ULD) to a specific flight for cargo consolidation.
- `SecurityReport` (PK: `entityId`) — A regulatory security report filed for cargo shipments, covering known-good supply chain verification and restricted items screening.
- `ShipmentTracking` (PK: `entityId`) — A tracking event record capturing the status and location of a cargo shipment at a given point in its journey.
- `CargoAcceptance` (PK: `entityId`) — An acceptance record confirming that cargo has been received and checked in at the carrier facility.
