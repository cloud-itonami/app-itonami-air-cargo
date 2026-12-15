import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileSecurityReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    relatedAwbNumbers: {
      displayName: 'RelatedAwbNumbers';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportType: {
      displayName: 'ReportType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    submittingEntity: {
      displayName: 'SubmittingEntity';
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
   * Submits a regulatory security report (RAC, HAZMAT, or LPM) linked to one or more AWB numbers.
   */
  export interface Params {
    readonly awbNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly relatedAwbNumbers?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportType: ActionParam.PrimitiveType<'string'>;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly submittingEntity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a regulatory security report (RAC, HAZMAT, or LPM) linked to one or more AWB numbers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileSecurityReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileSecurityReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a regulatory security report (RAC, HAZMAT, or LPM) linked to one or more AWB numbers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [awbNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [relatedAwbNumbers]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} reportType
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} submittingEntity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileSecurityReport extends ActionDefinition<fileSecurityReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileSecurityReport';
    description: 'Submits a regulatory security report (RAC, HAZMAT, or LPM) linked to one or more AWB numbers.';
    displayName: 'File Security Report';
    modifiedEntities: {
      SecurityReport: {
        created: true;
        modified: false;
      };
    };
    parameters: fileSecurityReport.ParamsDefinition;
    rid: 'ri.action.file-security-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-security-report';

    signatures: fileSecurityReport.Signatures;
  };
  apiName: 'fileSecurityReport';
  type: 'action';
  unsanitizedApiName: 'file-security-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileSecurityReport: fileSecurityReport = {
  apiName: 'fileSecurityReport',
  type: 'action',
  unsanitizedApiName: 'file-security-report',
  osdkMetadata: $osdkMetadata,
};
