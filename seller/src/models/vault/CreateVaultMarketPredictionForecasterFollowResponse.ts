import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionForecasterFollowResponse {
  forecasterId: string;
  following: boolean;
}

export function CreateVaultMarketPredictionForecasterFollowResponseFromJSON(json: any): CreateVaultMarketPredictionForecasterFollowResponse {
  return CreateVaultMarketPredictionForecasterFollowResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionForecasterFollowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionForecasterFollowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'forecasterId': json['forecasterId'],
    'following': json['following'],
  };
}

export function CreateVaultMarketPredictionForecasterFollowResponseToJSON(value?: CreateVaultMarketPredictionForecasterFollowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'forecasterId': value.forecasterId,
    'following': value.following,
  };
}

