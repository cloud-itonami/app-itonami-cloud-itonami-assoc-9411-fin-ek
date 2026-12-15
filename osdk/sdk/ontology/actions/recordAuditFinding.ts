import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAuditFinding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditDate: {
      displayName: 'AuditDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    auditId: {
      displayName: 'AuditId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditorName: {
      displayName: 'AuditorName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    auditResult: {
      displayName: 'AuditResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    auditType: {
      displayName: 'AuditType';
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
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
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
   * Log a new audit record with findings against a compliance obligation.
   */
  export interface Params {
    readonly auditDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly auditId: ActionParam.PrimitiveType<'string'>;

    readonly auditorName?: ActionParam.PrimitiveType<'string'> | null;

    readonly auditResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly auditType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new audit record with findings against a compliance obligation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAuditFinding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAuditFinding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new audit record with findings against a compliance obligation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} auditDate
 * @param {ActionParam.PrimitiveType<"string">} auditId
 * @param {ActionParam.PrimitiveType<"string">} [auditorName]
 * @param {ActionParam.PrimitiveType<"string">} [auditResult]
 * @param {ActionParam.PrimitiveType<"string">} auditType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [findingsCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAuditFinding extends ActionDefinition<recordAuditFinding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAuditFinding';
    description: 'Log a new audit record with findings against a compliance obligation.';
    displayName: 'Record Audit Finding';
    modifiedEntities: {
      AuditRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAuditFinding.ParamsDefinition;
    rid: 'ri.action.record-audit-finding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-audit-finding';

    signatures: recordAuditFinding.Signatures;
  };
  apiName: 'recordAuditFinding';
  type: 'action';
  unsanitizedApiName: 'record-audit-finding';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAuditFinding: recordAuditFinding = {
  apiName: 'recordAuditFinding',
  type: 'action',
  unsanitizedApiName: 'record-audit-finding',
  osdkMetadata: $osdkMetadata,
};
