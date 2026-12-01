import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketRateResponsePool {
  day: string;
  poolAprBps: number;
  poolUtilBps: number;
}

export function GetVaultMarketRateResponsePoolFromJSON(json: any): GetVaultMarketRateResponsePool {
  return GetVaultMarketRateResponsePoolFromJSONTyped(json, false);
}

export function GetVaultMarketRateResponsePoolFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRateResponsePool {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'poolAprBps': json['poolAprBps'],
    'poolUtilBps': json['poolUtilBps'],
  };
}

export function GetVaultMarketRateResponsePoolToJSON(value?: GetVaultMarketRateResponsePool | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'poolAprBps': value.poolAprBps,
    'poolUtilBps': value.poolUtilBps,
  };
}

