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

export namespace CargoBooking {
  export type PropertyKeys =
    | 'bookingId'
    | 'consigneeName'
    | 'createdAt'
    | 'destinationAirportCode'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'grossWeightKg'
    | 'originAirportCode'
    | 'pieceCount'
    | 'shipperName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly waybills: AirWaybill.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConsigneeName'
     */
    readonly consigneeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationAirportCode'
     */
    readonly destinationAirportCode: $PropType['string'] | undefined;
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
     *   display name: 'GrossWeightKg'
     */
    readonly grossWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginAirportCode'
     */
    readonly originAirportCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PieceCount'
     */
    readonly pieceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipperName'
     */
    readonly shipperName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CargoBooking, CargoBooking.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoBooking.Props = keyof CargoBooking.Props,
  > = $Osdk.Instance<CargoBooking, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CargoBooking.Props = keyof CargoBooking.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CargoBooking extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CargoBooking';
  primaryKeyApiName: 'bookingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CargoBooking.ObjectSet;
    props: CargoBooking.Props;
    linksType: CargoBooking.Links;
    strictProps: CargoBooking.StrictProps;
    requiredProps: 'bookingId';
    apiName: 'CargoBooking';
    description: 'A reservation of air freight capacity for a shipment, created via the createCargoBooking capability.';
    displayName: 'Cargo Booking';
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
      waybills: $ObjectMetadata.Link<AirWaybill, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bookingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsigneeName'
       */
      consigneeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationAirportCode'
       */
      destinationAirportCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GrossWeightKg'
       */
      grossWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginAirportCode'
       */
      originAirportCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PieceCount'
       */
      pieceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipperName'
       */
      shipperName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CargoBooking';
    status: 'ACTIVE';
    titleProperty: 'bookingId';
    type: 'object';
    visibility: undefined;
  };
}

export const CargoBooking = {
  type: 'object',
  apiName: 'CargoBooking',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bookingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CargoBooking',
  },
} satisfies CargoBooking & { internalDoNotUseMetadata: { rid: string } } as CargoBooking;
