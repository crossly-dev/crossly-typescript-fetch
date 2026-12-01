import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketExecutionQualityResponseTotal {
  orders: number;
  unitsOrdered: number;
  unitsFilled: number;
  fillRateBps?: number | null;
  medianTimeToFirstFillMs?: number | null;
  avgEffectiveSpreadBps?: number | null;
  avgQuotedSpreadBps?: number | null;
  effectiveOverQuoted?: number | null;
  avgShortfallBps?: number | null;
  measuredSpreads: number;
}

export function GetVaultMarketExecutionQualityResponseTotalFromJSON(json: any): GetVaultMarketExecutionQualityResponseTotal {
  return GetVaultMarketExecutionQualityResponseTotalFromJSONTyped(json, false);
}

export function GetVaultMarketExecutionQualityResponseTotalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketExecutionQualityResponseTotal {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orders': json['orders'],
    'unitsOrdered': json['unitsOrdered'],
    'unitsFilled': json['unitsFilled'],
    'fillRateBps': !exists(json, 'fillRateBps') ? undefined : json['fillRateBps'],
    'medianTimeToFirstFillMs': !exists(json, 'medianTimeToFirstFillMs') ? undefined : json['medianTimeToFirstFillMs'],
    'avgEffectiveSpreadBps': !exists(json, 'avgEffectiveSpreadBps') ? undefined : json['avgEffectiveSpreadBps'],
    'avgQuotedSpreadBps': !exists(json, 'avgQuotedSpreadBps') ? undefined : json['avgQuotedSpreadBps'],
    'effectiveOverQuoted': !exists(json, 'effectiveOverQuoted') ? undefined : json['effectiveOverQuoted'],
    'avgShortfallBps': !exists(json, 'avgShortfallBps') ? undefined : json['avgShortfallBps'],
    'measuredSpreads': json['measuredSpreads'],
  };
}

export function GetVaultMarketExecutionQualityResponseTotalToJSON(value?: GetVaultMarketExecutionQualityResponseTotal | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orders': value.orders,
    'unitsOrdered': value.unitsOrdered,
    'unitsFilled': value.unitsFilled,
    'fillRateBps': value.fillRateBps,
    'medianTimeToFirstFillMs': value.medianTimeToFirstFillMs,
    'avgEffectiveSpreadBps': value.avgEffectiveSpreadBps,
    'avgQuotedSpreadBps': value.avgQuotedSpreadBps,
    'effectiveOverQuoted': value.effectiveOverQuoted,
    'avgShortfallBps': value.avgShortfallBps,
    'measuredSpreads': value.measuredSpreads,
  };
}

