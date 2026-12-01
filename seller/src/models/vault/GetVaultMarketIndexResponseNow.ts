import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexResponseNow {
  day: string;
  value?: number | null;
}

export function GetVaultMarketIndexResponseNowFromJSON(json: any): GetVaultMarketIndexResponseNow {
  return GetVaultMarketIndexResponseNowFromJSONTyped(json, false);
}

export function GetVaultMarketIndexResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexResponseNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': !exists(json, 'value') ? undefined : json['value'],
  };
}

export function GetVaultMarketIndexResponseNowToJSON(value?: GetVaultMarketIndexResponseNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'value': value.value,
  };
}

