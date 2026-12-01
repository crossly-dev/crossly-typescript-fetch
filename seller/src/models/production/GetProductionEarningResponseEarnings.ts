import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionEarningResponseEarningsLines,
  GetProductionEarningResponseEarningsLinesFromJSON,
  GetProductionEarningResponseEarningsLinesFromJSONTyped,
  GetProductionEarningResponseEarningsLinesToJSON,
} from './GetProductionEarningResponseEarningsLines.ts';
import {
  GetProductionEarningResponseEarningsRecent,
  GetProductionEarningResponseEarningsRecentFromJSON,
  GetProductionEarningResponseEarningsRecentFromJSONTyped,
  GetProductionEarningResponseEarningsRecentToJSON,
} from './GetProductionEarningResponseEarningsRecent.ts';

export interface GetProductionEarningResponseEarnings {
  /**
   * CBX token decimals — the web layer formats base units against this.
   */
  decimals: number;
  /**
   * Current total CBX balance (earned + granted), base units as a string.
   */
  balanceBaseUnits: string;
  /**
   * Lifetime production royalties paid to this designer, base units as a string.
   */
  royaltyTotalBaseUnits: string;
  /**
   * How many royalty credits have been paid.
   */
  royaltyCount: number;
  /**
   * Most recent production royalty credits.
   */
  recent: Array<GetProductionEarningResponseEarningsRecent>;
  /**
   * The production lines these royalties came from (candidate + run + inventory).
   */
  lines: Array<GetProductionEarningResponseEarningsLines>;
}

export function GetProductionEarningResponseEarningsFromJSON(json: any): GetProductionEarningResponseEarnings {
  return GetProductionEarningResponseEarningsFromJSONTyped(json, false);
}

export function GetProductionEarningResponseEarningsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionEarningResponseEarnings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decimals': json['decimals'],
    'balanceBaseUnits': json['balanceBaseUnits'],
    'royaltyTotalBaseUnits': json['royaltyTotalBaseUnits'],
    'royaltyCount': json['royaltyCount'],
    'recent': ((json['recent'] as Array<any>).map(GetProductionEarningResponseEarningsRecentFromJSON)),
    'lines': ((json['lines'] as Array<any>).map(GetProductionEarningResponseEarningsLinesFromJSON)),
  };
}

export function GetProductionEarningResponseEarningsToJSON(value?: GetProductionEarningResponseEarnings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decimals': value.decimals,
    'balanceBaseUnits': value.balanceBaseUnits,
    'royaltyTotalBaseUnits': value.royaltyTotalBaseUnits,
    'royaltyCount': value.royaltyCount,
    'recent': ((value.recent as Array<any>).map(GetProductionEarningResponseEarningsRecentToJSON)),
    'lines': ((value.lines as Array<any>).map(GetProductionEarningResponseEarningsLinesToJSON)),
  };
}

