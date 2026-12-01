import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWorldFloorResponseBell,
  GetVaultMarketWorldFloorResponseBellFromJSON,
  GetVaultMarketWorldFloorResponseBellFromJSONTyped,
  GetVaultMarketWorldFloorResponseBellToJSON,
} from './GetVaultMarketWorldFloorResponseBell.ts';
import {
  GetVaultMarketWorldFloorResponseTickers,
  GetVaultMarketWorldFloorResponseTickersFromJSON,
  GetVaultMarketWorldFloorResponseTickersFromJSONTyped,
  GetVaultMarketWorldFloorResponseTickersToJSON,
} from './GetVaultMarketWorldFloorResponseTickers.ts';
import {
  GetVaultMarketWorldFloorResponseTrades,
  GetVaultMarketWorldFloorResponseTradesFromJSON,
  GetVaultMarketWorldFloorResponseTradesFromJSONTyped,
  GetVaultMarketWorldFloorResponseTradesToJSON,
} from './GetVaultMarketWorldFloorResponseTrades.ts';

export interface GetVaultMarketWorldFloorResponse {
  /**
   * Newest first, at most VM_FLOOR.maxRibbons, from the last day.
   */
  trades: Array<GetVaultMarketWorldFloorResponseTrades>;
  tickers: Array<GetVaultMarketWorldFloorResponseTickers>;
  bell: GetVaultMarketWorldFloorResponseBell;
  /**
   * Trades on every vault book in the last 24 hours.
   */
  trades24h: number;
  updatedAt: string;
}

export function GetVaultMarketWorldFloorResponseFromJSON(json: any): GetVaultMarketWorldFloorResponse {
  return GetVaultMarketWorldFloorResponseFromJSONTyped(json, false);
}

export function GetVaultMarketWorldFloorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorldFloorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'trades': ((json['trades'] as Array<any>).map(GetVaultMarketWorldFloorResponseTradesFromJSON)),
    'tickers': ((json['tickers'] as Array<any>).map(GetVaultMarketWorldFloorResponseTickersFromJSON)),
    'bell': GetVaultMarketWorldFloorResponseBellFromJSON(json['bell']),
    'trades24h': json['trades24h'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetVaultMarketWorldFloorResponseToJSON(value?: GetVaultMarketWorldFloorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trades': ((value.trades as Array<any>).map(GetVaultMarketWorldFloorResponseTradesToJSON)),
    'tickers': ((value.tickers as Array<any>).map(GetVaultMarketWorldFloorResponseTickersToJSON)),
    'bell': GetVaultMarketWorldFloorResponseBellToJSON(value.bell),
    'trades24h': value.trades24h,
    'updatedAt': value.updatedAt,
  };
}

