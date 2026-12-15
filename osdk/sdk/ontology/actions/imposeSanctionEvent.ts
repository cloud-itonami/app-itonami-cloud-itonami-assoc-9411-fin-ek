import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace imposeSanctionEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    monetaryAmount: {
      displayName: 'MonetaryAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    resolutionDate: {
      displayName: 'ResolutionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sanctionCode: {
      displayName: 'SanctionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sanctionDate: {
      displayName: 'SanctionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sanctionType: {
      displayName: 'SanctionType';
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
   * Record a disciplinary sanction against a member organization for non-compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly monetaryAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly resolutionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sanctionCode: ActionParam.PrimitiveType<'string'>;

    readonly sanctionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sanctionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a disciplinary sanction against a member organization for non-compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: imposeSanctionEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<imposeSanctionEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a disciplinary sanction against a member organization for non-compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"double">} [monetaryAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionDate]
 * @param {ActionParam.PrimitiveType<"string">} sanctionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} sanctionDate
 * @param {ActionParam.PrimitiveType<"string">} sanctionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface imposeSanctionEvent extends ActionDefinition<imposeSanctionEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'imposeSanctionEvent';
    description: 'Record a disciplinary sanction against a member organization for non-compliance.';
    displayName: 'Impose Sanction Event';
    modifiedEntities: {
      SanctionEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: imposeSanctionEvent.ParamsDefinition;
    rid: 'ri.action.impose-sanction-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'impose-sanction-event';

    signatures: imposeSanctionEvent.Signatures;
  };
  apiName: 'imposeSanctionEvent';
  type: 'action';
  unsanitizedApiName: 'impose-sanction-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const imposeSanctionEvent: imposeSanctionEvent = {
  apiName: 'imposeSanctionEvent',
  type: 'action',
  unsanitizedApiName: 'impose-sanction-event',
  osdkMetadata: $osdkMetadata,
};
