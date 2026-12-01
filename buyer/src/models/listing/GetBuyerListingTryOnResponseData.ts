import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingTryOnResponseData {
  eligible: boolean;
  configured: boolean;
}

export function GetBuyerListingTryOnResponseDataFromJSON(json: any): GetBuyerListingTryOnResponseData {
  return GetBuyerListingTryOnResponseDataFromJSONTyped(json, false);
}

export function GetBuyerListingTryOnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingTryOnResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'configured': json['configured'],
  };
}

export function GetBuyerListingTryOnResponseDataToJSON(value?: GetBuyerListingTryOnResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'configured': value.configured,
  };
}

