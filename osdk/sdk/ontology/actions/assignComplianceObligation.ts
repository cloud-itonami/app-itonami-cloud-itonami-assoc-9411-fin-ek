import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignComplianceObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dueDate: {
      displayName: 'DueDate';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationCode: {
      displayName: 'ObligationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationDescription: {
      displayName: 'ObligationDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    penaltyAmount: {
      displayName: 'PenaltyAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
  };

  /**
   * Link a compliance obligation to a member organization based on an active regulatory rule.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationCode: ActionParam.PrimitiveType<'string'>;

    readonly obligationDescription: ActionParam.PrimitiveType<'string'>;

    readonly penaltyAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly severityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Link a compliance obligation to a member organization based on an active regulatory rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignComplianceObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignComplianceObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Link a compliance obligation to a member organization based on an active regulatory rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dueDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} obligationCode
 * @param {ActionParam.PrimitiveType<"string">} obligationDescription
 * @param {ActionParam.PrimitiveType<"double">} [penaltyAmount]
 * @param {ActionParam.PrimitiveType<"string">} [severityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignComplianceObligation extends ActionDefinition<assignComplianceObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignComplianceObligation';
    description: 'Link a compliance obligation to a member organization based on an active regulatory rule.';
    displayName: 'Assign Compliance Obligation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: assignComplianceObligation.ParamsDefinition;
    rid: 'ri.action.assign-compliance-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-compliance-obligation';

    signatures: assignComplianceObligation.Signatures;
  };
  apiName: 'assignComplianceObligation';
  type: 'action';
  unsanitizedApiName: 'assign-compliance-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignComplianceObligation: assignComplianceObligation = {
  apiName: 'assignComplianceObligation',
  type: 'action',
  unsanitizedApiName: 'assign-compliance-obligation',
  osdkMetadata: $osdkMetadata,
};
