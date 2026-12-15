import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CargoBooking } from './CargoBooking.js';
import type { ShipmentTracking } from './ShipmentTracking.js';
import type { UldAllocation } from './UldAllocation.js';
import type { SecurityReport } from './SecurityReport.js';
import type { CargoAcceptance } from './CargoAcceptance.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AirWaybill {
  export type PropertyKeys =
    | 'awbNumber'
    | 'bookingId'
    | 'carrierCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isMaster'
    | 'issueTimestamp'
    | 'routingStatus'
    | 'totalChargesYen'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly acceptances: CargoAcceptance.ObjectSet;
    readonly booking: $SingleLinkAccessor<CargoBooking>;
    readonly securityReports: SecurityReport.ObjectSet;
    readonly trackingEvents: ShipmentTracking.ObjectSet;
    readonly uldAllocations: UldAllocation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwbNumber'
     */
    readonly awbNumber: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CarrierCode'
     */
    readonly carrierCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsMaster'
     */
    readonly isMaster: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueTimestamp'
     */
    readonly issueTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutingStatus'
     */
    readonly routingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalChargesYen'
     */
    readonly totalChargesYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AirWaybill, AirWaybill.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirWaybill.Props = keyof AirWaybill.Props,
  > = $Osdk.Instance<AirWaybill, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AirWaybill.Props = keyof AirWaybill.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AirWaybill extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AirWaybill';
  primaryKeyApiName: 'awbNumber';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AirWaybill.ObjectSet;
    props: AirWaybill.Props;
    linksType: AirWaybill.Links;
    strictProps: AirWaybill.StrictProps;
    requiredProps: 'awbNumber';
    apiName: 'AirWaybill';
    description: 'An AWB document issued for a cargo shipment, serving as the contract of carriage and tracking reference.';
    displayName: 'Air Waybill';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      acceptances: $ObjectMetadata.Link<CargoAcceptance, true>;
      booking: $ObjectMetadata.Link<CargoBooking, false>;
      securityReports: $ObjectMetadata.Link<SecurityReport, true>;
      trackingEvents: $ObjectMetadata.Link<ShipmentTracking, true>;
      uldAllocations: $ObjectMetadata.Link<UldAllocation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'awbNumber';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwbNumber'
       */
      awbNumber: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CarrierCode'
       */
      carrierCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsMaster'
       */
      isMaster: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueTimestamp'
       */
      issueTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutingStatus'
       */
      routingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalChargesYen'
       */
      totalChargesYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AirWaybill';
    status: 'ACTIVE';
    titleProperty: 'awbNumber';
    type: 'object';
    visibility: undefined;
  };
}

export const AirWaybill = {
  type: 'object',
  apiName: 'AirWaybill',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'awbNumber',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AirWaybill',
  },
} satisfies AirWaybill & { internalDoNotUseMetadata: { rid: string } } as AirWaybill;
