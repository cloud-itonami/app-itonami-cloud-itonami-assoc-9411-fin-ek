import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishRuleRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorizingBody: {
      displayName: 'AuthorizingBody';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    changeSummary: {
      displayName: 'ChangeSummary';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCurrent: {
      displayName: 'IsCurrent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revisionDate: {
      displayName: 'RevisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revisionNumber: {
      displayName: 'RevisionNumber';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Create a new revision entry for an existing regulatory rule.
   */
  export interface Params {
    readonly authorizingBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly changeSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly revisionNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new revision entry for an existing regulatory rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishRuleRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishRuleRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new revision entry for an existing regulatory rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [authorizingBody]
 * @param {ActionParam.PrimitiveType<"string">} changeSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrent]
 * @param {ActionParam.PrimitiveType<"timestamp">} revisionDate
 * @param {ActionParam.PrimitiveType<"integer">} revisionNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishRuleRevision extends ActionDefinition<publishRuleRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishRuleRevision';
    description: 'Create a new revision entry for an existing regulatory rule.';
    displayName: 'Publish Rule Revision';
    modifiedEntities: {
      RuleRevision: {
        created: true;
        modified: false;
      };
    };
    parameters: publishRuleRevision.ParamsDefinition;
    rid: 'ri.action.publish-rule-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-rule-revision';

    signatures: publishRuleRevision.Signatures;
  };
  apiName: 'publishRuleRevision';
  type: 'action';
  unsanitizedApiName: 'publish-rule-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishRuleRevision: publishRuleRevision = {
  apiName: 'publishRuleRevision',
  type: 'action',
  unsanitizedApiName: 'publish-rule-revision',
  osdkMetadata: $osdkMetadata,
};
