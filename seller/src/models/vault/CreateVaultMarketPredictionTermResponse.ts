import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPredictionTermResponse {
  termsVersion: string;
  venue: CreateVaultMarketPredictionTermResponseVenueEnum;
}

export enum CreateVaultMarketPredictionTermResponseVenueEnum {
  Self = 'self',
  Partner = 'partner'
}

export function CreateVaultMarketPredictionTermResponseFromJSON(json: any): CreateVaultMarketPredictionTermResponse {
  return CreateVaultMarketPredictionTermResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPredictionTermResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionTermResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'termsVersion': json['termsVersion'],
    'venue': json['venue'],
  };
}

export function CreateVaultMarketPredictionTermResponseToJSON(value?: CreateVaultMarketPredictionTermResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'termsVersion': value.termsVersion,
    'venue': value.venue,
  };
}

