import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketLearnResponsePins {
  first: string;
  all: string;
}

export function GetVaultMarketLearnResponsePinsFromJSON(json: any): GetVaultMarketLearnResponsePins {
  return GetVaultMarketLearnResponsePinsFromJSONTyped(json, false);
}

export function GetVaultMarketLearnResponsePinsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLearnResponsePins {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'first': json['first'],
    'all': json['all'],
  };
}

export function GetVaultMarketLearnResponsePinsToJSON(value?: GetVaultMarketLearnResponsePins | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'first': value.first,
    'all': value.all,
  };
}

