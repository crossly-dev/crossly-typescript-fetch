import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketIndexResponseNow {
  day: string;
  value?: number | null;
}

export function GetBuyerVaultMarketIndexResponseNowFromJSON(json: any): GetBuyerVaultMarketIndexResponseNow {
  return GetBuyerVaultMarketIndexResponseNowFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketIndexResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketIndexResponseNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'value': !exists(json, 'value') ? undefined : json['value'],
  };
}

export function GetBuyerVaultMarketIndexResponseNowToJSON(value?: GetBuyerVaultMarketIndexResponseNow | null): any {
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

