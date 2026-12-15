import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTrackingEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    eventCode: {
      displayName: 'EventCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventLocation: {
      displayName: 'EventLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isException: {
      displayName: 'IsException';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    trackingEventId: {
      displayName: 'TrackingEventId';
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
   * Appends a new IATA-coded tracking event to an existing AWB's shipment history.
   */
  export interface Params {
    readonly awbNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventCode: ActionParam.PrimitiveType<'string'>;

    readonly eventLocation: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isException?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trackingEventId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new IATA-coded tracking event to an existing AWB's shipment history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTrackingEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTrackingEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new IATA-coded tracking event to an existing AWB's shipment history.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} awbNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventCode
 * @param {ActionParam.PrimitiveType<"string">} eventLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [eventTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isException]
 * @param {ActionParam.PrimitiveType<"string">} trackingEventId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTrackingEvent extends ActionDefinition<recordTrackingEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTrackingEvent';
    description: "Appends a new IATA-coded tracking event to an existing AWB's shipment history.";
    displayName: 'Record Tracking Event';
    modifiedEntities: {
      ShipmentTracking: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTrackingEvent.ParamsDefinition;
    rid: 'ri.action.record-tracking-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-tracking-event';

    signatures: recordTrackingEvent.Signatures;
  };
  apiName: 'recordTrackingEvent';
  type: 'action';
  unsanitizedApiName: 'record-tracking-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTrackingEvent: recordTrackingEvent = {
  apiName: 'recordTrackingEvent',
  type: 'action',
  unsanitizedApiName: 'record-tracking-event',
  osdkMetadata: $osdkMetadata,
};
