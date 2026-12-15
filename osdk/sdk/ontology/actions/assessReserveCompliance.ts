import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessReserveCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentStatus: {
      displayName: 'AssessmentStatus';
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
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReviewed: {
      displayName: 'LastReviewed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiredRatio: {
      displayName: 'RequiredRatio';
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
   * Evaluates a member bank's reserve holdings against the applicable reserve requirement ratio and updates the assessment status.
   */
  export interface Params {
    readonly assessmentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiredRatio: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a member bank's reserve holdings against the applicable reserve requirement ratio and updates the assessment status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessReserveCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessReserveCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a member bank's reserve holdings against the applicable reserve requirement ratio and updates the assessment status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewed]
 * @param {ActionParam.PrimitiveType<"double">} requiredRatio
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessReserveCompliance extends ActionDefinition<assessReserveCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessReserveCompliance';
    description: "Evaluates a member bank's reserve holdings against the applicable reserve requirement ratio and updates the assessment status.";
    displayName: 'Assess Reserve Compliance';
    modifiedEntities: {
      ReserveRequirement: {
        created: true;
        modified: false;
      };
    };
    parameters: assessReserveCompliance.ParamsDefinition;
    rid: 'ri.action.assess-reserve-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-reserve-compliance';

    signatures: assessReserveCompliance.Signatures;
  };
  apiName: 'assessReserveCompliance';
  type: 'action';
  unsanitizedApiName: 'assess-reserve-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessReserveCompliance: assessReserveCompliance = {
  apiName: 'assessReserveCompliance',
  type: 'action',
  unsanitizedApiName: 'assess-reserve-compliance',
  osdkMetadata: $osdkMetadata,
};
