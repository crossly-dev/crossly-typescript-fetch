import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderLinkListingRequest {
  listingId: string;
  platformListingId?: string;
}

export function CreateOrderLinkListingRequestFromJSON(json: any): CreateOrderLinkListingRequest {
  return CreateOrderLinkListingRequestFromJSONTyped(json, false);
}

export function CreateOrderLinkListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLinkListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
  };
}

export function CreateOrderLinkListingRequestToJSON(value?: CreateOrderLinkListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
  };
}

