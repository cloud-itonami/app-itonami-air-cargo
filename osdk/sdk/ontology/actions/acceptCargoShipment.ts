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
    acceptanceReference: {
      displayName: 'AcceptanceReference';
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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDiscrepancyFlagged: {
      displayName: 'IsDiscrepancyFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pieceCountVerified: {
      displayName: 'PieceCountVerified';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
    weightVerifiedKg: {
      displayName: 'WeightVerifiedKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Accepts and checks in cargo at the carrier facility, verifying piece count and weight against the booking.
   */
  export interface Params {
    readonly acceptanceReference: ActionParam.PrimitiveType<'string'>;

    readonly acceptanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDiscrepancyFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pieceCountVerified: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightVerifiedKg?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Accepts and checks in cargo at the carrier facility, verifying piece count and weight against the booking.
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
 * Accepts and checks in cargo at the carrier facility, verifying piece count and weight against the booking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} acceptanceReference
 * @param {ActionParam.PrimitiveType<"timestamp">} acceptanceTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDiscrepancyFlagged]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} pieceCountVerified
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weightVerifiedKg]
 */
export interface acceptCargoShipment extends ActionDefinition<acceptCargoShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acceptCargoShipment';
    description: 'Accepts and checks in cargo at the carrier facility, verifying piece count and weight against the booking.';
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
