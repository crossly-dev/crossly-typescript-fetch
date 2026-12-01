import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketCreatorAttributionResponse {
  attribution: any | null;
}

export function CreateVaultMarketCreatorAttributionResponseFromJSON(json: any): CreateVaultMarketCreatorAttributionResponse {
  return CreateVaultMarketCreatorAttributionResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketCreatorAttributionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketCreatorAttributionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'attribution': json['attribution'],
  };
}

export function CreateVaultMarketCreatorAttributionResponseToJSON(value?: CreateVaultMarketCreatorAttributionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'attribution': value.attribution,
  };
}

