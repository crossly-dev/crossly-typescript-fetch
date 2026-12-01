import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmHandleResponseData {
  handle: string;
  available: boolean;
  reason?: string | null;
  priceBaseUnits: string;
  decimals: number;
}

export function GetCosmHandleResponseDataFromJSON(json: any): GetCosmHandleResponseData {
  return GetCosmHandleResponseDataFromJSONTyped(json, false);
}

export function GetCosmHandleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmHandleResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'priceBaseUnits': json['priceBaseUnits'],
    'decimals': json['decimals'],
  };
}

export function GetCosmHandleResponseDataToJSON(value?: GetCosmHandleResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'available': value.available,
    'reason': value.reason,
    'priceBaseUnits': value.priceBaseUnits,
    'decimals': value.decimals,
  };
}

