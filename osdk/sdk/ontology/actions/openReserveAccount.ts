import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openReserveAccount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accountNumber: {
      displayName: 'AccountNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    activeFlag: {
      displayName: 'ActiveFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentBalance: {
      displayName: 'CurrentBalance';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    openingDate: {
      displayName: 'OpeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Opens a new reserve account for a member bank, assigns an account number, and sets the initial status to open.
   */
  export interface Params {
    readonly accountNumber: ActionParam.PrimitiveType<'string'>;

    readonly activeFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentBalance: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly openingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new reserve account for a member bank, assigns an account number, and sets the initial status to open.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openReserveAccount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openReserveAccount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new reserve account for a member bank, assigns an account number, and sets the initial status to open.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accountNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [activeFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentBalance
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} openingDate
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openReserveAccount extends ActionDefinition<openReserveAccount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openReserveAccount';
    description: 'Opens a new reserve account for a member bank, assigns an account number, and sets the initial status to open.';
    displayName: 'Open Reserve Account';
    modifiedEntities: {
      ReserveAccount: {
        created: true;
        modified: false;
      };
    };
    parameters: openReserveAccount.ParamsDefinition;
    rid: 'ri.action.open-reserve-account';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-reserve-account';

    signatures: openReserveAccount.Signatures;
  };
  apiName: 'openReserveAccount';
  type: 'action';
  unsanitizedApiName: 'open-reserve-account';
  osdkMetadata: typeof $osdkMetadata;
}

export const openReserveAccount: openReserveAccount = {
  apiName: 'openReserveAccount',
  type: 'action',
  unsanitizedApiName: 'open-reserve-account',
  osdkMetadata: $osdkMetadata,
};
