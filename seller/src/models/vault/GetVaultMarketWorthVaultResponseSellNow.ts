import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWorthVaultResponseSellNowBlocked,
  GetVaultMarketWorthVaultResponseSellNowBlockedFromJSON,
  GetVaultMarketWorthVaultResponseSellNowBlockedFromJSONTyped,
  GetVaultMarketWorthVaultResponseSellNowBlockedToJSON,
} from './GetVaultMarketWorthVaultResponseSellNowBlocked.ts';

export interface GetVaultMarketWorthVaultResponseSellNow {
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
  blocked: Array<GetVaultMarketWorthVaultResponseSellNowBlocked>;
}

export function GetVaultMarketWorthVaultResponseSellNowFromJSON(json: any): GetVaultMarketWorthVaultResponseSellNow {
  return GetVaultMarketWorthVaultResponseSellNowFromJSONTyped(json, false);
}

export function GetVaultMarketWorthVaultResponseSellNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthVaultResponseSellNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'note': json['note'],
    'proceedsCents': json['proceedsCents'],
    'units': json['units'],
    'unplacedUnits': json['unplacedUnits'],
    'keys': json['keys'],
    'blocked': ((json['blocked'] as Array<any>).map(GetVaultMarketWorthVaultResponseSellNowBlockedFromJSON)),
  };
}

export function GetVaultMarketWorthVaultResponseSellNowToJSON(value?: GetVaultMarketWorthVaultResponseSellNow | null): any {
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
    'blocked': ((value.blocked as Array<any>).map(GetVaultMarketWorthVaultResponseSellNowBlockedToJSON)),
  };
}

