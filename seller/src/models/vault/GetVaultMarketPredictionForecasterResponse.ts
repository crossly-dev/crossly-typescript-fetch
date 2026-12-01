import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionForecasterResponse {
  displayName?: string | null;
  _public: boolean;
  publicSince?: string | null;
  followers: number;
}

export function GetVaultMarketPredictionForecasterResponseFromJSON(json: any): GetVaultMarketPredictionForecasterResponse {
  return GetVaultMarketPredictionForecasterResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionForecasterResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionForecasterResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    '_public': json['public'],
    'publicSince': !exists(json, 'publicSince') ? undefined : json['publicSince'],
    'followers': json['followers'],
  };
}

export function GetVaultMarketPredictionForecasterResponseToJSON(value?: GetVaultMarketPredictionForecasterResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'displayName': value.displayName,
    'public': value._public,
    'publicSince': value.publicSince,
    'followers': value.followers,
  };
}

