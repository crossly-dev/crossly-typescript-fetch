import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketUnitQuoteResponseSellBack,
  GetVaultMarketUnitQuoteResponseSellBackFromJSON,
  GetVaultMarketUnitQuoteResponseSellBackFromJSONTyped,
  GetVaultMarketUnitQuoteResponseSellBackToJSON,
} from './GetVaultMarketUnitQuoteResponseSellBack.ts';

export interface GetVaultMarketUnitQuoteResponse {
  vaultItemId: string;
  bookKey?: string | null;
  markCents?: number | null;
  markSource?: string | null;
  /**
   * The highest open bid that can take this unit now (never the owner's own).
   */
  bestBidCents?: number | null;
  /**
   * Units bid at the best price.
   */
  bestBidUnits: number;
  /**
   * Sell now: fills at the best bid, before the market fee. Null = no bid, or Instant Exit is not open on this key.
   */
  instantExitCents?: number | null;
  /**
   * Why Instant Exit is not available now, in plain words.
   */
  instantExitReason?: string | null;
  sellBack?: GetVaultMarketUnitQuoteResponseSellBack | null;
}

export function GetVaultMarketUnitQuoteResponseFromJSON(json: any): GetVaultMarketUnitQuoteResponse {
  return GetVaultMarketUnitQuoteResponseFromJSONTyped(json, false);
}

export function GetVaultMarketUnitQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultItemId': json['vaultItemId'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'markSource': !exists(json, 'markSource') ? undefined : json['markSource'],
    'bestBidCents': !exists(json, 'bestBidCents') ? undefined : json['bestBidCents'],
    'bestBidUnits': json['bestBidUnits'],
    'instantExitCents': !exists(json, 'instantExitCents') ? undefined : json['instantExitCents'],
    'instantExitReason': !exists(json, 'instantExitReason') ? undefined : json['instantExitReason'],
    'sellBack': !exists(json, 'sellBack') ? undefined : GetVaultMarketUnitQuoteResponseSellBackFromJSON(json['sellBack']),
  };
}

export function GetVaultMarketUnitQuoteResponseToJSON(value?: GetVaultMarketUnitQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultItemId': value.vaultItemId,
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'markSource': value.markSource,
    'bestBidCents': value.bestBidCents,
    'bestBidUnits': value.bestBidUnits,
    'instantExitCents': value.instantExitCents,
    'instantExitReason': value.instantExitReason,
    'sellBack': GetVaultMarketUnitQuoteResponseSellBackToJSON(value.sellBack),
  };
}

