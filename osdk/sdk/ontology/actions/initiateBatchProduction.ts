import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateBatchProduction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualYield: {
      displayName: 'ActualYield';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    batchCode: {
      displayName: 'BatchCode';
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
    dosageForm: {
      displayName: 'DosageForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    plannedQuantity: {
      displayName: 'PlannedQuantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    productionStart: {
      displayName: 'ProductionStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productSku: {
      displayName: 'ProductSku';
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
   * Creates a new manufacturing batch record and sets production start timestamp.
   */
  export interface Params {
    readonly actualYield?: ActionParam.PrimitiveType<'double'> | null;

    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dosageForm: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plannedQuantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly productionStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productSku: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new manufacturing batch record and sets production start timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateBatchProduction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateBatchProduction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new manufacturing batch record and sets production start timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualYield]
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dosageForm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [plannedQuantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [productionStart]
 * @param {ActionParam.PrimitiveType<"string">} productSku
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateBatchProduction extends ActionDefinition<initiateBatchProduction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateBatchProduction';
    description: 'Creates a new manufacturing batch record and sets production start timestamp.';
    displayName: 'Initiate Batch Production';
    modifiedEntities: {
      ManufacturingBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateBatchProduction.ParamsDefinition;
    rid: 'ri.action.initiate-batch-production';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-batch-production';

    signatures: initiateBatchProduction.Signatures;
  };
  apiName: 'initiateBatchProduction';
  type: 'action';
  unsanitizedApiName: 'initiate-batch-production';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateBatchProduction: initiateBatchProduction = {
  apiName: 'initiateBatchProduction',
  type: 'action',
  unsanitizedApiName: 'initiate-batch-production',
  osdkMetadata: $osdkMetadata,
};
