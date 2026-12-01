import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryStockCountVarianceResponseDataTotals {
  lines: number;
  match: number;
  over: number;
  _short: number;
  missing: number;
  uncounted: number;
  unexpected: number;
  /**
   * Sum of the positive item-line variances.
   */
  unitsOver: number;
  /**
   * Sum of the negative item-line variances, as a positive number.
   */
  unitsShort: number;
}

export function GetInventoryStockCountVarianceResponseDataTotalsFromJSON(json: any): GetInventoryStockCountVarianceResponseDataTotals {
  return GetInventoryStockCountVarianceResponseDataTotalsFromJSONTyped(json, false);
}

export function GetInventoryStockCountVarianceResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountVarianceResponseDataTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': json['lines'],
    'match': json['match'],
    'over': json['over'],
    '_short': json['short'],
    'missing': json['missing'],
    'uncounted': json['uncounted'],
    'unexpected': json['unexpected'],
    'unitsOver': json['unitsOver'],
    'unitsShort': json['unitsShort'],
  };
}

export function GetInventoryStockCountVarianceResponseDataTotalsToJSON(value?: GetInventoryStockCountVarianceResponseDataTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': value.lines,
    'match': value.match,
    'over': value.over,
    'short': value._short,
    'missing': value.missing,
    'uncounted': value.uncounted,
    'unexpected': value.unexpected,
    'unitsOver': value.unitsOver,
    'unitsShort': value.unitsShort,
  };
}

