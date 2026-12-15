import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace releaseSettlementBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchReference: {
      displayName: 'BatchReference';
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
    instructionCount: {
      displayName: 'InstructionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    releaseStatus: {
      displayName: 'ReleaseStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    releaseTimestamp: {
      displayName: 'ReleaseTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalAmount: {
      displayName: 'TotalAmount';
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
   * Releases a settlement batch for interbank clearing after verifying approval status and reserve sufficiency.
   */
  export interface Params {
    readonly batchReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instructionCount: ActionParam.PrimitiveType<'integer'>;

    readonly releaseStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly releaseTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Releases a settlement batch for interbank clearing after verifying approval status and reserve sufficiency.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: releaseSettlementBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<releaseSettlementBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Releases a settlement batch for interbank clearing after verifying approval status and reserve sufficiency.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} instructionCount
 * @param {ActionParam.PrimitiveType<"string">} [releaseStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [releaseTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface releaseSettlementBatch extends ActionDefinition<releaseSettlementBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'releaseSettlementBatch';
    description: 'Releases a settlement batch for interbank clearing after verifying approval status and reserve sufficiency.';
    displayName: 'Release Settlement Batch';
    modifiedEntities: {
      SettlementBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: releaseSettlementBatch.ParamsDefinition;
    rid: 'ri.action.release-settlement-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'release-settlement-batch';

    signatures: releaseSettlementBatch.Signatures;
  };
  apiName: 'releaseSettlementBatch';
  type: 'action';
  unsanitizedApiName: 'release-settlement-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const releaseSettlementBatch: releaseSettlementBatch = {
  apiName: 'releaseSettlementBatch',
  type: 'action',
  unsanitizedApiName: 'release-settlement-batch',
  osdkMetadata: $osdkMetadata,
};
