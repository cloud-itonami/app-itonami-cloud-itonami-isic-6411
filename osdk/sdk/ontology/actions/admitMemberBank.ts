import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitMemberBank {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFlag: {
      displayName: 'ActiveFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    bankName: {
      displayName: 'BankName';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseStatus: {
      displayName: 'LicenseStatus';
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
   * Registers a new member bank into the central-banking system, validates licensing, and initiates reserve-account opening.
   */
  export interface Params {
    readonly activeFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly bankName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly licenseStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new member bank into the central-banking system, validates licensing, and initiates reserve-account opening.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitMemberBank.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitMemberBank.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new member bank into the central-banking system, validates licensing, and initiates reserve-account opening.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeFlag]
 * @param {ActionParam.PrimitiveType<"string">} bankName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} licenseStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitMemberBank extends ActionDefinition<admitMemberBank.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitMemberBank';
    description: 'Registers a new member bank into the central-banking system, validates licensing, and initiates reserve-account opening.';
    displayName: 'Admit Member Bank';
    modifiedEntities: {
      MemberBank: {
        created: true;
        modified: false;
      };
    };
    parameters: admitMemberBank.ParamsDefinition;
    rid: 'ri.action.admit-member-bank';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-member-bank';

    signatures: admitMemberBank.Signatures;
  };
  apiName: 'admitMemberBank';
  type: 'action';
  unsanitizedApiName: 'admit-member-bank';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitMemberBank: admitMemberBank = {
  apiName: 'admitMemberBank',
  type: 'action',
  unsanitizedApiName: 'admit-member-bank',
  osdkMetadata: $osdkMetadata,
};
