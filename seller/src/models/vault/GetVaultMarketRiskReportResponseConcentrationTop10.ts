import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseConcentrationTop10 {
  title: string;
  bookKey: string;
  valueCents: number;
  shareBps: number;
  units: number;
  shareOfVaultStockBps?: number | null;
  /**
   * Units held over the key's average daily volume, in bps (10,000 = a full day of volume).
   */
  shareOfAdvBps?: number | null;
  daysToLiquidate?: number | null;
}

export function GetVaultMarketRiskReportResponseConcentrationTop10FromJSON(json: any): GetVaultMarketRiskReportResponseConcentrationTop10 {
  return GetVaultMarketRiskReportResponseConcentrationTop10FromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseConcentrationTop10FromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseConcentrationTop10 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'bookKey': json['bookKey'],
    'valueCents': json['valueCents'],
    'shareBps': json['shareBps'],
    'units': json['units'],
    'shareOfVaultStockBps': !exists(json, 'shareOfVaultStockBps') ? undefined : json['shareOfVaultStockBps'],
    'shareOfAdvBps': !exists(json, 'shareOfAdvBps') ? undefined : json['shareOfAdvBps'],
    'daysToLiquidate': !exists(json, 'daysToLiquidate') ? undefined : json['daysToLiquidate'],
  };
}

export function GetVaultMarketRiskReportResponseConcentrationTop10ToJSON(value?: GetVaultMarketRiskReportResponseConcentrationTop10 | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'bookKey': value.bookKey,
    'valueCents': value.valueCents,
    'shareBps': value.shareBps,
    'units': value.units,
    'shareOfVaultStockBps': value.shareOfVaultStockBps,
    'shareOfAdvBps': value.shareOfAdvBps,
    'daysToLiquidate': value.daysToLiquidate,
  };
}

