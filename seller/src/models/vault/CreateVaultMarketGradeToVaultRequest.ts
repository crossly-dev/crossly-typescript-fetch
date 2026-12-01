import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketGradeToVaultRequest {
  source: CreateVaultMarketGradeToVaultRequestSourceEnum;
  inventoryItemId?: string;
  vaultItemId?: string;
  runId?: string;
  /**
   * What it is worth, for the grader's tier limit and insurance (a raw vault unit defaults to its mark).
   */
  declaredValueCents?: number;
  /**
   * The price in mind. Shown again after the grade; never placed without a confirmation.
   */
  targetPriceCents?: number;
  prescreen?: boolean;
  missMode?: CreateVaultMarketGradeToVaultRequestMissModeEnum;
}

export enum CreateVaultMarketGradeToVaultRequestSourceEnum {
  Inventory = 'inventory',
  VaultUnit = 'vault_unit'
}/**
*/
export enum CreateVaultMarketGradeToVaultRequestMissModeEnum {
  Release = 'release',
  RollOver = 'roll_over'
}

export function CreateVaultMarketGradeToVaultRequestFromJSON(json: any): CreateVaultMarketGradeToVaultRequest {
  return CreateVaultMarketGradeToVaultRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketGradeToVaultRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradeToVaultRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
    'runId': !exists(json, 'runId') ? undefined : json['runId'],
    'declaredValueCents': !exists(json, 'declaredValueCents') ? undefined : json['declaredValueCents'],
    'targetPriceCents': !exists(json, 'targetPriceCents') ? undefined : json['targetPriceCents'],
    'prescreen': !exists(json, 'prescreen') ? undefined : json['prescreen'],
    'missMode': !exists(json, 'missMode') ? undefined : json['missMode'],
  };
}

export function CreateVaultMarketGradeToVaultRequestToJSON(value?: CreateVaultMarketGradeToVaultRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'inventoryItemId': value.inventoryItemId,
    'vaultItemId': value.vaultItemId,
    'runId': value.runId,
    'declaredValueCents': value.declaredValueCents,
    'targetPriceCents': value.targetPriceCents,
    'prescreen': value.prescreen,
    'missMode': value.missMode,
  };
}

