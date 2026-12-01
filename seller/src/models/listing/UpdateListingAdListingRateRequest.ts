import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingAdListingRateRequest {
  ratePct: number;
}

export function UpdateListingAdListingRateRequestFromJSON(json: any): UpdateListingAdListingRateRequest {
  return UpdateListingAdListingRateRequestFromJSONTyped(json, false);
}

export function UpdateListingAdListingRateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingAdListingRateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ratePct': json['ratePct'],
  };
}

export function UpdateListingAdListingRateRequestToJSON(value?: UpdateListingAdListingRateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ratePct': value.ratePct,
  };
}

