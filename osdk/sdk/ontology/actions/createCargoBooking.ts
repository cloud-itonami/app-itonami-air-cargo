import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createCargoBooking {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consigneeName: {
      displayName: 'ConsigneeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationAirportCode: {
      displayName: 'DestinationAirportCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grossWeightKg: {
      displayName: 'GrossWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    originAirportCode: {
      displayName: 'OriginAirportCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pieceCount: {
      displayName: 'PieceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    shipperName: {
      displayName: 'ShipperName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new cargo booking record with origin/destination airports, weight, and piece count. Mirrors the createCargoBooking capability exposed in APP_CAPABILITIES.
   */
  export interface Params {
    readonly bookingId: ActionParam.PrimitiveType<'string'>;

    readonly consigneeName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationAirportCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly originAirportCode: ActionParam.PrimitiveType<'string'>;

    readonly pieceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly shipperName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new cargo booking record with origin/destination airports, weight, and piece count. Mirrors the createCargoBooking capability exposed in APP_CAPABILITIES.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createCargoBooking.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createCargoBooking.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new cargo booking record with origin/destination airports, weight, and piece count. Mirrors the createCargoBooking capability exposed in APP_CAPABILITIES.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bookingId
 * @param {ActionParam.PrimitiveType<"string">} consigneeName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationAirportCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [grossWeightKg]
 * @param {ActionParam.PrimitiveType<"string">} originAirportCode
 * @param {ActionParam.PrimitiveType<"integer">} [pieceCount]
 * @param {ActionParam.PrimitiveType<"string">} shipperName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createCargoBooking extends ActionDefinition<createCargoBooking.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createCargoBooking';
    description: 'Creates a new cargo booking record with origin/destination airports, weight, and piece count. Mirrors the createCargoBooking capability exposed in APP_CAPABILITIES.';
    displayName: 'Create Cargo Booking';
    modifiedEntities: {
      CargoBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: createCargoBooking.ParamsDefinition;
    rid: 'ri.action.create-cargo-booking';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-cargo-booking';

    signatures: createCargoBooking.Signatures;
  };
  apiName: 'createCargoBooking';
  type: 'action';
  unsanitizedApiName: 'create-cargo-booking';
  osdkMetadata: typeof $osdkMetadata;
}

export const createCargoBooking: createCargoBooking = {
  apiName: 'createCargoBooking',
  type: 'action',
  unsanitizedApiName: 'create-cargo-booking',
  osdkMetadata: $osdkMetadata,
};
