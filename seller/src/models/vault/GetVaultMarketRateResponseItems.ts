import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRateResponseItems {
  day: string;
  borrowAprBps?: number | null;
  lendUtilBps?: number | null;
  lentUnits?: number | null;
  stockUnits?: number | null;
  poolAprBps: number;
  poolUtilBps: number;
}

export function GetVaultMarketRateResponseItemsFromJSON(json: any): GetVaultMarketRateResponseItems {
  return GetVaultMarketRateResponseItemsFromJSONTyped(json, false);
}

export function GetVaultMarketRateResponseItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRateResponseItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'borrowAprBps': !exists(json, 'borrowAprBps') ? undefined : json['borrowAprBps'],
    'lendUtilBps': !exists(json, 'lendUtilBps') ? undefined : json['lendUtilBps'],
    'lentUnits': !exists(json, 'lentUnits') ? undefined : json['lentUnits'],
    'stockUnits': !exists(json, 'stockUnits') ? undefined : json['stockUnits'],
    'poolAprBps': json['poolAprBps'],
    'poolUtilBps': json['poolUtilBps'],
  };
}

export function GetVaultMarketRateResponseItemsToJSON(value?: GetVaultMarketRateResponseItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'borrowAprBps': value.borrowAprBps,
    'lendUtilBps': value.lendUtilBps,
    'lentUnits': value.lentUnits,
    'stockUnits': value.stockUnits,
    'poolAprBps': value.poolAprBps,
    'poolUtilBps': value.poolUtilBps,
  };
}

