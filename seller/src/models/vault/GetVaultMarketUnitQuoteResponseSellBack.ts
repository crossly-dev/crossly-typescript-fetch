import { exists, mapValues } from '../../runtime.ts';
/**
 * The pack's own sell-back for this pull, while it is still open.
 */
export interface GetVaultMarketUnitQuoteResponseSellBack {
  creditCents: number;
  closesAt: string;
}

export function GetVaultMarketUnitQuoteResponseSellBackFromJSON(json: any): GetVaultMarketUnitQuoteResponseSellBack {
  return GetVaultMarketUnitQuoteResponseSellBackFromJSONTyped(json, false);
}

export function GetVaultMarketUnitQuoteResponseSellBackFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitQuoteResponseSellBack {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creditCents': json['creditCents'],
    'closesAt': json['closesAt'],
  };
}

export function GetVaultMarketUnitQuoteResponseSellBackToJSON(value?: GetVaultMarketUnitQuoteResponseSellBack | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creditCents': value.creditCents,
    'closesAt': value.closesAt,
  };
}

