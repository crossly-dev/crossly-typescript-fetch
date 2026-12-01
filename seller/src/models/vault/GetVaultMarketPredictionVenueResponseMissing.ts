import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionVenueResponseMissing {
  self: Array<string>;
  partner: Array<string>;
  live: Array<string>;
}

export function GetVaultMarketPredictionVenueResponseMissingFromJSON(json: any): GetVaultMarketPredictionVenueResponseMissing {
  return GetVaultMarketPredictionVenueResponseMissingFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionVenueResponseMissingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionVenueResponseMissing {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'self': json['self'],
    'partner': json['partner'],
    'live': json['live'],
  };
}

export function GetVaultMarketPredictionVenueResponseMissingToJSON(value?: GetVaultMarketPredictionVenueResponseMissing | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'self': value.self,
    'partner': value.partner,
    'live': value.live,
  };
}

