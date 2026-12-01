import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketWorthResponseSellNowBlocked,
  GetBuyerVaultMarketWorthResponseSellNowBlockedFromJSON,
  GetBuyerVaultMarketWorthResponseSellNowBlockedFromJSONTyped,
  GetBuyerVaultMarketWorthResponseSellNowBlockedToJSON,
} from './GetBuyerVaultMarketWorthResponseSellNowBlocked.ts';

export interface GetBuyerVaultMarketWorthResponseSellNow {
  note: string;
  proceedsCents: number;
  /**
   * Units the walk could place into today's bids.
   */
  units: number;
  /**
   * Units free to sell that today's bids could not absorb (above the floor).
   */
  unplacedUnits: number;
  /**
   * Keys with at least one unit placed.
   */
  keys: number;
  /**
   * Keys the holder holds that cannot be exited now, with the reason the Instant Exit gives.
   */
  blocked: Array<GetBuyerVaultMarketWorthResponseSellNowBlocked>;
}

export function GetBuyerVaultMarketWorthResponseSellNowFromJSON(json: any): GetBuyerVaultMarketWorthResponseSellNow {
  return GetBuyerVaultMarketWorthResponseSellNowFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketWorthResponseSellNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketWorthResponseSellNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'note': json['note'],
    'proceedsCents': json['proceedsCents'],
    'units': json['units'],
    'unplacedUnits': json['unplacedUnits'],
    'keys': json['keys'],
    'blocked': ((json['blocked'] as Array<any>).map(GetBuyerVaultMarketWorthResponseSellNowBlockedFromJSON)),
  };
}

export function GetBuyerVaultMarketWorthResponseSellNowToJSON(value?: GetBuyerVaultMarketWorthResponseSellNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'note': value.note,
    'proceedsCents': value.proceedsCents,
    'units': value.units,
    'unplacedUnits': value.unplacedUnits,
    'keys': value.keys,
    'blocked': ((value.blocked as Array<any>).map(GetBuyerVaultMarketWorthResponseSellNowBlockedToJSON)),
  };
}

