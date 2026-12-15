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

export namespace UldAllocation {
  export type PropertyKeys =
    | 'allocationId'
    | 'allocationTimestamp'
    | 'awbNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'flightNumber'
    | 'governanceStatus'
    | 'loadedWeightKg'
    | 'maxPayloadKg'
    | 'uldNumber'
    | 'uldType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly waybill: $SingleLinkAccessor<AirWaybill>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocationId'
     */
    readonly allocationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AllocationTimestamp'
     */
    readonly allocationTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlightNumber'
     */
    readonly flightNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadedWeightKg'
     */
    readonly loadedWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxPayloadKg'
     */
    readonly maxPayloadKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UldNumber'
     */
    readonly uldNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UldType'
     */
    readonly uldType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<UldAllocation, UldAllocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UldAllocation.Props = keyof UldAllocation.Props,
  > = $Osdk.Instance<UldAllocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UldAllocation.Props = keyof UldAllocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface UldAllocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'UldAllocation';
  primaryKeyApiName: 'allocationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: UldAllocation.ObjectSet;
    props: UldAllocation.Props;
    linksType: UldAllocation.Links;
    strictProps: UldAllocation.StrictProps;
    requiredProps: 'allocationId';
    apiName: 'UldAllocation';
    description: 'An allocation record assigning a Unit Load Device to a flight for cargo loading.';
    displayName: 'ULD Allocation';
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
    primaryKeyApiName: 'allocationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocationId'
       */
      allocationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AllocationTimestamp'
       */
      allocationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlightNumber'
       */
      flightNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadedWeightKg'
       */
      loadedWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxPayloadKg'
       */
      maxPayloadKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UldNumber'
       */
      uldNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UldType'
       */
      uldType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.UldAllocation';
    status: 'ACTIVE';
    titleProperty: 'allocationId';
    type: 'object';
    visibility: undefined;
  };
}

export const UldAllocation = {
  type: 'object',
  apiName: 'UldAllocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'allocationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.UldAllocation',
  },
} satisfies UldAllocation & { internalDoNotUseMetadata: { rid: string } } as UldAllocation;
