import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAdvanceQuoteResponseUnit {
  maxCents: number;
  eligible: boolean;
  reason?: string | null;
  vaultItemId: string;
  skuName?: string | null;
  bookKey?: string | null;
  tier?: GetVaultMarketAdvanceQuoteResponseUnitTierEnum;
  markCents?: number | null;
  /**
   * The mark's quality (A/B/C/none, services/vault-markets/marks.ts readMark): only A and B carry a loan.
   */
  markQuality?: string | null;
  maxLtvBps: number;
  liqLtvBps: number;
}

export enum GetVaultMarketAdvanceQuoteResponseUnitTierEnum {
  Closed = 'closed',
  Standard = 'standard',
  Deep = 'deep',
  Thin = 'thin'
}

export function GetVaultMarketAdvanceQuoteResponseUnitFromJSON(json: any): GetVaultMarketAdvanceQuoteResponseUnit {
  return GetVaultMarketAdvanceQuoteResponseUnitFromJSONTyped(json, false);
}

export function GetVaultMarketAdvanceQuoteResponseUnitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAdvanceQuoteResponseUnit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxCents': json['maxCents'],
    'eligible': json['eligible'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'vaultItemId': json['vaultItemId'],
    'skuName': !exists(json, 'skuName') ? undefined : json['skuName'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markQuality': !exists(json, 'markQuality') ? undefined : json['markQuality'],
    'maxLtvBps': json['maxLtvBps'],
    'liqLtvBps': json['liqLtvBps'],
  };
}

export function GetVaultMarketAdvanceQuoteResponseUnitToJSON(value?: GetVaultMarketAdvanceQuoteResponseUnit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxCents': value.maxCents,
    'eligible': value.eligible,
    'reason': value.reason,
    'vaultItemId': value.vaultItemId,
    'skuName': value.skuName,
    'bookKey': value.bookKey,
    'tier': value.tier,
    'markCents': value.markCents,
    'markQuality': value.markQuality,
    'maxLtvBps': value.maxLtvBps,
    'liqLtvBps': value.liqLtvBps,
  };
}

