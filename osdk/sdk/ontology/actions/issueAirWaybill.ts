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
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    carrierCode: {
      displayName: 'CarrierCode';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMaster: {
      displayName: 'IsMaster';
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
    routingStatus: {
      displayName: 'RoutingStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalChargesYen: {
      displayName: 'TotalChargesYen';
      multiplicity: false;
      nullable: false;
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
   * Issues a new AWB for a confirmed booking, assigning a carrier code and computing total charges. Mirrors the issueAirWaybill capability.
   */
  export interface Params {
    readonly awbNumber: ActionParam.PrimitiveType<'string'>;

    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly carrierCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMaster?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly routingStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalChargesYen: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a new AWB for a confirmed booking, assigning a carrier code and computing total charges. Mirrors the issueAirWaybill capability.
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
 * Issues a new AWB for a confirmed booking, assigning a carrier code and computing total charges. Mirrors the issueAirWaybill capability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} awbNumber
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"string">} carrierCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMaster]
 * @param {ActionParam.PrimitiveType<"timestamp">} issueTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [routingStatus]
 * @param {ActionParam.PrimitiveType<"double">} totalChargesYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueAirWaybill extends ActionDefinition<issueAirWaybill.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueAirWaybill';
    description: 'Issues a new AWB for a confirmed booking, assigning a carrier code and computing total charges. Mirrors the issueAirWaybill capability.';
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
