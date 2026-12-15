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
    allocationId: {
      displayName: 'AllocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    allocationTimestamp: {
      displayName: 'AllocationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    awbNumber: {
      displayName: 'AwbNumber';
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
    loadedWeightKg: {
      displayName: 'LoadedWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    maxPayloadKg: {
      displayName: 'MaxPayloadKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    uldNumber: {
      displayName: 'UldNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    uldType: {
      displayName: 'UldType';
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
   * Assigns a Unit Load Device to a specific flight number and records the maximum payload capacity.
   */
  export interface Params {
    readonly allocationId: ActionParam.PrimitiveType<'string'>;

    readonly allocationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly awbNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly loadedWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly maxPayloadKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly uldNumber: ActionParam.PrimitiveType<'string'>;

    readonly uldType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a Unit Load Device to a specific flight number and records the maximum payload capacity.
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
 * Assigns a Unit Load Device to a specific flight number and records the maximum payload capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allocationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [awbNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [loadedWeightKg]
 * @param {ActionParam.PrimitiveType<"double">} [maxPayloadKg]
 * @param {ActionParam.PrimitiveType<"string">} uldNumber
 * @param {ActionParam.PrimitiveType<"string">} uldType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateUldToFlight extends ActionDefinition<allocateUldToFlight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateUldToFlight';
    description: 'Assigns a Unit Load Device to a specific flight number and records the maximum payload capacity.';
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
