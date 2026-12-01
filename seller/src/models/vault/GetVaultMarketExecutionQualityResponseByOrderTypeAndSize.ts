import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketExecutionQualityResponseByOrderTypeAndSize {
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
  type: string;
  size: GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeSizeEnum;
  sizeLabel: string;
}

export enum GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeSizeEnum {
  Under500 = 'under_500',
  _5002500 = '500_2500',
  _250010000 = '2500_10000',
  _10000Plus = '10000_plus'
}

export function GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSON(json: any): GetVaultMarketExecutionQualityResponseByOrderTypeAndSize {
  return GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSONTyped(json, false);
}

export function GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketExecutionQualityResponseByOrderTypeAndSize {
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
    'type': json['type'],
    'size': json['size'],
    'sizeLabel': json['sizeLabel'],
  };
}

export function GetVaultMarketExecutionQualityResponseByOrderTypeAndSizeToJSON(value?: GetVaultMarketExecutionQualityResponseByOrderTypeAndSize | null): any {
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
    'type': value.type,
    'size': value.size,
    'sizeLabel': value.sizeLabel,
  };
}

