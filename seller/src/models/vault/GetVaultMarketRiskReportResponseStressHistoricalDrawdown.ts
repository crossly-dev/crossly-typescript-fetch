import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRiskReportResponseStressHistoricalDrawdown {
  category: string;
  index?: string | null;
  drawdownBps: number;
  peakDay?: string | null;
  troughDay?: string | null;
  days: number;
  pnlCents?: number | null;
}

export function GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSON(json: any): GetVaultMarketRiskReportResponseStressHistoricalDrawdown {
  return GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSONTyped(json, false);
}

export function GetVaultMarketRiskReportResponseStressHistoricalDrawdownFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponseStressHistoricalDrawdown {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'category': json['category'],
    'index': !exists(json, 'index') ? undefined : json['index'],
    'drawdownBps': json['drawdownBps'],
    'peakDay': !exists(json, 'peakDay') ? undefined : json['peakDay'],
    'troughDay': !exists(json, 'troughDay') ? undefined : json['troughDay'],
    'days': json['days'],
    'pnlCents': !exists(json, 'pnlCents') ? undefined : json['pnlCents'],
  };
}

export function GetVaultMarketRiskReportResponseStressHistoricalDrawdownToJSON(value?: GetVaultMarketRiskReportResponseStressHistoricalDrawdown | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'category': value.category,
    'index': value.index,
    'drawdownBps': value.drawdownBps,
    'peakDay': value.peakDay,
    'troughDay': value.troughDay,
    'days': value.days,
    'pnlCents': value.pnlCents,
  };
}

