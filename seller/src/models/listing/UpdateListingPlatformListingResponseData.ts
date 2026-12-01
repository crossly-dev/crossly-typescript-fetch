import { exists, mapValues } from '../../runtime.ts';
export interface UpdateListingPlatformListingResponseData {
  jobId?: string | null;
  price: string;
  currency?: string | null;
  marketplaceId?: string | null;
}

export function UpdateListingPlatformListingResponseDataFromJSON(json: any): UpdateListingPlatformListingResponseData {
  return UpdateListingPlatformListingResponseDataFromJSONTyped(json, false);
}

export function UpdateListingPlatformListingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingPlatformListingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
    'price': json['price'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'marketplaceId': !exists(json, 'marketplaceId') ? undefined : json['marketplaceId'],
  };
}

export function UpdateListingPlatformListingResponseDataToJSON(value?: UpdateListingPlatformListingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'jobId': value.jobId,
    'price': value.price,
    'currency': value.currency,
    'marketplaceId': value.marketplaceId,
  };
}

