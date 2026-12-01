import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCreditResponseUnits {
  vaultItemId: string;
  bookKey: string;
  tier: string;
  status: string;
  markCents: number;
  markCentsAtPledge: number;
  selloffPriceCents: any | null;
  sellingInRounds: boolean;
  saleCents?: number | null;
  proceedsCents?: number | null;
}

export function GetVaultMarketCreditResponseUnitsFromJSON(json: any): GetVaultMarketCreditResponseUnits {
  return GetVaultMarketCreditResponseUnitsFromJSONTyped(json, false);
}

export function GetVaultMarketCreditResponseUnitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreditResponseUnits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'bookKey': json['bookKey'],
    'tier': json['tier'],
    'status': json['status'],
    'markCents': json['markCents'],
    'markCentsAtPledge': json['markCentsAtPledge'],
    'selloffPriceCents': json['selloffPriceCents'],
    'sellingInRounds': json['sellingInRounds'],
    'saleCents': !exists(json, 'saleCents') ? undefined : json['saleCents'],
    'proceedsCents': !exists(json, 'proceedsCents') ? undefined : json['proceedsCents'],
  };
}

export function GetVaultMarketCreditResponseUnitsToJSON(value?: GetVaultMarketCreditResponseUnits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'bookKey': value.bookKey,
    'tier': value.tier,
    'status': value.status,
    'markCents': value.markCents,
    'markCentsAtPledge': value.markCentsAtPledge,
    'selloffPriceCents': value.selloffPriceCents,
    'sellingInRounds': value.sellingInRounds,
    'saleCents': value.saleCents,
    'proceedsCents': value.proceedsCents,
  };
}

