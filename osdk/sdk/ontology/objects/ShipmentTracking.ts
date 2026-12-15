import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AirWaybill } from './AirWaybill.js';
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

export namespace ShipmentTracking {
  export type PropertyKeys =
    | 'awbNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventCode'
    | 'eventLocation'
    | 'eventTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'isException'
    | 'trackingEventId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly waybill: $SingleLinkAccessor<AirWaybill>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AwbNumber'
     */
    readonly awbNumber: $PropType['string'] | undefined;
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
     *   display name: 'EventCode'
     */
    readonly eventCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventLocation'
     */
    readonly eventLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventTimestamp'
     */
    readonly eventTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsException'
     */
    readonly isException: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrackingEventId'
     */
    readonly trackingEventId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ShipmentTracking, ShipmentTracking.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShipmentTracking.Props = keyof ShipmentTracking.Props,
  > = $Osdk.Instance<ShipmentTracking, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShipmentTracking.Props = keyof ShipmentTracking.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShipmentTracking extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShipmentTracking';
  primaryKeyApiName: 'trackingEventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShipmentTracking.ObjectSet;
    props: ShipmentTracking.Props;
    linksType: ShipmentTracking.Links;
    strictProps: ShipmentTracking.StrictProps;
    requiredProps: 'trackingEventId';
    apiName: 'ShipmentTracking';
    description: 'A tracking event record for a cargo shipment, updated as the shipment progresses through the network.';
    displayName: 'Shipment Tracking';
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
      waybill: $ObjectMetadata.Link<AirWaybill, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'trackingEventId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AwbNumber'
       */
      awbNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EventCode'
       */
      eventCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventLocation'
       */
      eventLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventTimestamp'
       */
      eventTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsException'
       */
      isException: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrackingEventId'
       */
      trackingEventId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ShipmentTracking';
    status: 'ACTIVE';
    titleProperty: 'trackingEventId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShipmentTracking = {
  type: 'object',
  apiName: 'ShipmentTracking',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'trackingEventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShipmentTracking',
  },
} satisfies ShipmentTracking & { internalDoNotUseMetadata: { rid: string } } as ShipmentTracking;
