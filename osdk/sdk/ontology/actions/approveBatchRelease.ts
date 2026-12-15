import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBatchRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistId: {
      displayName: 'ChecklistId';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passedItems: {
      displayName: 'PassedItems';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reviewerName: {
      displayName: 'ReviewerName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalItems: {
      displayName: 'TotalItems';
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
   * Completes the release checklist and marks the batch as approved for market distribution.
   */
  export interface Params {
    readonly checklistId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passedItems: ActionParam.PrimitiveType<'integer'>;

    readonly reviewerName?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalItems: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes the release checklist and marks the batch as approved for market distribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBatchRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBatchRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Completes the release checklist and marks the batch as approved for market distribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"integer">} passedItems
 * @param {ActionParam.PrimitiveType<"string">} [reviewerName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} totalItems
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveBatchRelease extends ActionDefinition<approveBatchRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBatchRelease';
    description: 'Completes the release checklist and marks the batch as approved for market distribution.';
    displayName: 'Approve Batch Release';
    modifiedEntities: {
      ReleaseChecklist: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBatchRelease.ParamsDefinition;
    rid: 'ri.action.approve-batch-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-batch-release';

    signatures: approveBatchRelease.Signatures;
  };
  apiName: 'approveBatchRelease';
  type: 'action';
  unsanitizedApiName: 'approve-batch-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBatchRelease: approveBatchRelease = {
  apiName: 'approveBatchRelease',
  type: 'action',
  unsanitizedApiName: 'approve-batch-release',
  osdkMetadata: $osdkMetadata,
};
