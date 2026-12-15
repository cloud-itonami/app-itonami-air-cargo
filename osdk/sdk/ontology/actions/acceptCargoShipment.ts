import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acceptCargoShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptanceId: {
      displayName: 'AcceptanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    acceptanceTimestamp: {
      displayName: 'AcceptanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    awbNumber: {
      displayName: 'AwbNumber';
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
    facilityCode: {
      displayName: 'FacilityCode';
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
    hasDiscrepancy: {
      displayName: 'HasDiscrepancy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pieceCountVerified: {
      displayName: 'PieceCountVerified';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    weightVerifiedKg: {
      displayName: 'WeightVerifiedKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records physical acceptance of cargo at the airport facility, verifying piece count and weight against the AWB. Mirrors the acceptCargo capability.
   */
  export interface Params {
    readonly acceptanceId: ActionParam.PrimitiveType<'string'>;

    readonly acceptanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly awbNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasDiscrepancy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pieceCountVerified?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightVerifiedKg?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records physical acceptance of cargo at the airport facility, verifying piece count and weight against the AWB. Mirrors the acceptCargo capability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acceptCargoShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acceptCargoShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records physical acceptance of cargo at the airport facility, verifying piece count and weight against the AWB. Mirrors the acceptCargo capability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} acceptanceId
 * @param {ActionParam.PrimitiveType<"timestamp">} acceptanceTimestamp
 * @param {ActionParam.PrimitiveType<"string">} awbNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasDiscrepancy]
 * @param {ActionParam.PrimitiveType<"integer">} [pieceCountVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weightVerifiedKg]
 */
export interface acceptCargoShipment extends ActionDefinition<acceptCargoShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acceptCargoShipment';
    description: 'Records physical acceptance of cargo at the airport facility, verifying piece count and weight against the AWB. Mirrors the acceptCargo capability.';
    displayName: 'Accept Cargo Shipment';
    modifiedEntities: {
      CargoAcceptance: {
        created: true;
        modified: false;
      };
    };
    parameters: acceptCargoShipment.ParamsDefinition;
    rid: 'ri.action.accept-cargo-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accept-cargo-shipment';

    signatures: acceptCargoShipment.Signatures;
  };
  apiName: 'acceptCargoShipment';
  type: 'action';
  unsanitizedApiName: 'accept-cargo-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const acceptCargoShipment: acceptCargoShipment = {
  apiName: 'acceptCargoShipment',
  type: 'action',
  unsanitizedApiName: 'accept-cargo-shipment',
  osdkMetadata: $osdkMetadata,
};
