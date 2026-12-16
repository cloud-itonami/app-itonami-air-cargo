import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateUldToFlight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedWeightKg: {
      displayName: 'AllocatedWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    allocationTimestamp: {
      displayName: 'AllocationTimestamp';
      multiplicity: false;
      nullable: true;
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
    flightNumber: {
      displayName: 'FlightNumber';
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
    isContaminated: {
      displayName: 'IsContaminated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxPayloadKg: {
      displayName: 'MaxPayloadKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    uldId: {
      displayName: 'UldId';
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
   * Allocates a Unit Load Device to a specific flight, recording payload capacity and allocated weight.
   */
  export interface Params {
    readonly allocatedWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly allocationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isContaminated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxPayloadKg: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly uldId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allocates a Unit Load Device to a specific flight, recording payload capacity and allocated weight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateUldToFlight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateUldToFlight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allocates a Unit Load Device to a specific flight, recording payload capacity and allocated weight.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [allocatedWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isContaminated]
 * @param {ActionParam.PrimitiveType<"double">} maxPayloadKg
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} uldId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateUldToFlight extends ActionDefinition<allocateUldToFlight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateUldToFlight';
    description: 'Allocates a Unit Load Device to a specific flight, recording payload capacity and allocated weight.';
    displayName: 'Allocate ULD to Flight';
    modifiedEntities: {
      UldAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateUldToFlight.ParamsDefinition;
    rid: 'ri.action.allocate-uld-to-flight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-uld-to-flight';

    signatures: allocateUldToFlight.Signatures;
  };
  apiName: 'allocateUldToFlight';
  type: 'action';
  unsanitizedApiName: 'allocate-uld-to-flight';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateUldToFlight: allocateUldToFlight = {
  apiName: 'allocateUldToFlight',
  type: 'action',
  unsanitizedApiName: 'allocate-uld-to-flight',
  osdkMetadata: $osdkMetadata,
};
