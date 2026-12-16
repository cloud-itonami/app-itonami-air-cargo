import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueAirWaybill {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awbNumber: {
      displayName: 'AwbNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isMasterWaybill: {
      displayName: 'IsMasterWaybill';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueTimestamp: {
      displayName: 'IssueTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingCarrierCode: {
      displayName: 'IssuingCarrierCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    totalChargedWeightKg: {
      displayName: 'TotalChargedWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Issues a new air waybill linked to an existing cargo booking, generating the AWB number and validation digest.
   */
  export interface Params {
    readonly awbNumber: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMasterWaybill?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingCarrierCode: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalChargedWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a new air waybill linked to an existing cargo booking, generating the AWB number and validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueAirWaybill.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueAirWaybill.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a new air waybill linked to an existing cargo booking, generating the AWB number and validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} awbNumber
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMasterWaybill]
 * @param {ActionParam.PrimitiveType<"timestamp">} issueTimestamp
 * @param {ActionParam.PrimitiveType<"string">} issuingCarrierCode
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [totalChargedWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueAirWaybill extends ActionDefinition<issueAirWaybill.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueAirWaybill';
    description: 'Issues a new air waybill linked to an existing cargo booking, generating the AWB number and validation digest.';
    displayName: 'Issue Air Waybill';
    modifiedEntities: {
      AirWaybill: {
        created: true;
        modified: false;
      };
    };
    parameters: issueAirWaybill.ParamsDefinition;
    rid: 'ri.action.issue-air-waybill';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-air-waybill';

    signatures: issueAirWaybill.Signatures;
  };
  apiName: 'issueAirWaybill';
  type: 'action';
  unsanitizedApiName: 'issue-air-waybill';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueAirWaybill: issueAirWaybill = {
  apiName: 'issueAirWaybill',
  type: 'action',
  unsanitizedApiName: 'issue-air-waybill',
  osdkMetadata: $osdkMetadata,
};
