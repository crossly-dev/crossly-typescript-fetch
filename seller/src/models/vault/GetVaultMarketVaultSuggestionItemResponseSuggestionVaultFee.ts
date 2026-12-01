import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFee {
  sellNowFeeBps: number;
  sellNowFeeCents?: number | null;
  listFeeBps: number;
  storageCentsPerMonth: number;
  /**
   * The best bid less the sell-now fee, null without a bid.
   */
  netNowCents?: number | null;
  line: string;
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFee {
  return GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeFromJSONTyped(json, false);
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFee {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellNowFeeBps': json['sellNowFeeBps'],
    'sellNowFeeCents': !exists(json, 'sellNowFeeCents') ? undefined : json['sellNowFeeCents'],
    'listFeeBps': json['listFeeBps'],
    'storageCentsPerMonth': json['storageCentsPerMonth'],
    'netNowCents': !exists(json, 'netNowCents') ? undefined : json['netNowCents'],
    'line': json['line'],
  };
}

export function GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFeeToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestionVaultFee | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellNowFeeBps': value.sellNowFeeBps,
    'sellNowFeeCents': value.sellNowFeeCents,
    'listFeeBps': value.listFeeBps,
    'storageCentsPerMonth': value.storageCentsPerMonth,
    'netNowCents': value.netNowCents,
    'line': value.line,
  };
}

