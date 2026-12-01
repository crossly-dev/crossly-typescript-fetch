import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTcaResponseSummary {
  orders: number;
  unitsOrdered: number;
  unitsFilled: number;
  avgShortfallBps?: number | null;
  avgSlippageVsMidBps?: number | null;
  avgEffectiveSpreadBps?: number | null;
}

export function GetVaultMarketTcaResponseSummaryFromJSON(json: any): GetVaultMarketTcaResponseSummary {
  return GetVaultMarketTcaResponseSummaryFromJSONTyped(json, false);
}

export function GetVaultMarketTcaResponseSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTcaResponseSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orders': json['orders'],
    'unitsOrdered': json['unitsOrdered'],
    'unitsFilled': json['unitsFilled'],
    'avgShortfallBps': !exists(json, 'avgShortfallBps') ? undefined : json['avgShortfallBps'],
    'avgSlippageVsMidBps': !exists(json, 'avgSlippageVsMidBps') ? undefined : json['avgSlippageVsMidBps'],
    'avgEffectiveSpreadBps': !exists(json, 'avgEffectiveSpreadBps') ? undefined : json['avgEffectiveSpreadBps'],
  };
}

export function GetVaultMarketTcaResponseSummaryToJSON(value?: GetVaultMarketTcaResponseSummary | null): any {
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
    'avgShortfallBps': value.avgShortfallBps,
    'avgSlippageVsMidBps': value.avgSlippageVsMidBps,
    'avgEffectiveSpreadBps': value.avgEffectiveSpreadBps,
  };
}

