import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWorthResponseMineSellNow,
  GetVaultMarketWorthResponseMineSellNowFromJSON,
  GetVaultMarketWorthResponseMineSellNowFromJSONTyped,
  GetVaultMarketWorthResponseMineSellNowToJSON,
} from './GetVaultMarketWorthResponseMineSellNow.ts';

/**
 * Null when signed out.
 */
export interface GetVaultMarketWorthResponseMine {
  units: number;
  sellableUnits: number;
  /**
   * The unit Instant Exit would sell first (the oldest free one), or null.
   */
  sellUnitId?: string | null;
  sellableUnitIds: Array<string>;
  atMarkCents?: number | null;
  sellNow?: GetVaultMarketWorthResponseMineSellNow | null;
}

export function GetVaultMarketWorthResponseMineFromJSON(json: any): GetVaultMarketWorthResponseMine {
  return GetVaultMarketWorthResponseMineFromJSONTyped(json, false);
}

export function GetVaultMarketWorthResponseMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'units': json['units'],
    'sellableUnits': json['sellableUnits'],
    'sellUnitId': !exists(json, 'sellUnitId') ? undefined : json['sellUnitId'],
    'sellableUnitIds': json['sellableUnitIds'],
    'atMarkCents': !exists(json, 'atMarkCents') ? undefined : json['atMarkCents'],
    'sellNow': !exists(json, 'sellNow') ? undefined : GetVaultMarketWorthResponseMineSellNowFromJSON(json['sellNow']),
  };
}

export function GetVaultMarketWorthResponseMineToJSON(value?: GetVaultMarketWorthResponseMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'units': value.units,
    'sellableUnits': value.sellableUnits,
    'sellUnitId': value.sellUnitId,
    'sellableUnitIds': value.sellableUnitIds,
    'atMarkCents': value.atMarkCents,
    'sellNow': GetVaultMarketWorthResponseMineSellNowToJSON(value.sellNow),
  };
}

