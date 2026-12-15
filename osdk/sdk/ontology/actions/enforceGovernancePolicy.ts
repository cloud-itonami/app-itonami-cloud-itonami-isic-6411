import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceGovernancePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcementEnabled: {
      displayName: 'EnforcementEnabled';
      multiplicity: false;
      nullable: true;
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
    policyCategory: {
      displayName: 'PolicyCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyName: {
      displayName: 'PolicyName';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Applies a governance policy to all linked reserve requirements and correspondent records, triggering automated enforcement checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyCategory: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a governance policy to all linked reserve requirements and correspondent records, triggering automated enforcement checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceGovernancePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceGovernancePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a governance policy to all linked reserve requirements and correspondent records, triggering automated enforcement checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [enforcementEnabled]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyCategory
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface enforceGovernancePolicy extends ActionDefinition<enforceGovernancePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceGovernancePolicy';
    description: 'Applies a governance policy to all linked reserve requirements and correspondent records, triggering automated enforcement checks.';
    displayName: 'Enforce Governance Policy';
    modifiedEntities: {
      GovernancePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceGovernancePolicy.ParamsDefinition;
    rid: 'ri.action.enforce-governance-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-governance-policy';

    signatures: enforceGovernancePolicy.Signatures;
  };
  apiName: 'enforceGovernancePolicy';
  type: 'action';
  unsanitizedApiName: 'enforce-governance-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceGovernancePolicy: enforceGovernancePolicy = {
  apiName: 'enforceGovernancePolicy',
  type: 'action',
  unsanitizedApiName: 'enforce-governance-policy',
  osdkMetadata: $osdkMetadata,
};
