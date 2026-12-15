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

export namespace CargoAcceptance {
  export type PropertyKeys =
    | 'acceptanceId'
    | 'acceptanceTimestamp'
    | 'awbNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityCode'
    | 'governanceStatus'
    | 'hasDiscrepancy'
    | 'pieceCountVerified'
    | 'updatedAt'
    | 'validationDigest'
    | 'weightVerifiedKg';

  export interface Links {
    readonly waybill: $SingleLinkAccessor<AirWaybill>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcceptanceId'
     */
    readonly acceptanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AcceptanceTimestamp'
     */
    readonly acceptanceTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'FacilityCode'
     */
    readonly facilityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasDiscrepancy'
     */
    readonly hasDiscrepancy: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PieceCountVerified'
     */
    readonly pieceCountVerified: $PropType['integer'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WeightVerifiedKg'
     */
    readonly weightVerifiedKg: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CargoAcceptance, CargoAcceptance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoAcceptance.Props = keyof CargoAcceptance.Props,
  > = $Osdk.Instance<CargoAcceptance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoAcceptance.Props = keyof CargoAcceptance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CargoAcceptance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CargoAcceptance';
  primaryKeyApiName: 'acceptanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CargoAcceptance.ObjectSet;
    props: CargoAcceptance.Props;
    linksType: CargoAcceptance.Links;
    strictProps: CargoAcceptance.StrictProps;
    requiredProps: 'acceptanceId';
    apiName: 'CargoAcceptance';
    description: 'An acceptance record confirming that cargo has been physically received and checked in at the airport facility.';
    displayName: 'Cargo Acceptance';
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
    primaryKeyApiName: 'acceptanceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcceptanceId'
       */
      acceptanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AcceptanceTimestamp'
       */
      acceptanceTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FacilityCode'
       */
      facilityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasDiscrepancy'
       */
      hasDiscrepancy: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PieceCountVerified'
       */
      pieceCountVerified: $PropertyDef<'integer', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WeightVerifiedKg'
       */
      weightVerifiedKg: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.CargoAcceptance';
    status: 'ACTIVE';
    titleProperty: 'acceptanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const CargoAcceptance = {
  type: 'object',
  apiName: 'CargoAcceptance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'acceptanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CargoAcceptance',
  },
} satisfies CargoAcceptance & { internalDoNotUseMetadata: { rid: string } } as CargoAcceptance;
