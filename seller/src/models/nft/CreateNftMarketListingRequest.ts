import { exists, mapValues } from '../../runtime.ts';
export interface CreateNftMarketListingRequest {
  ownershipId: string;
  priceCents: any | null;
}

export function CreateNftMarketListingRequestFromJSON(json: any): CreateNftMarketListingRequest {
  return CreateNftMarketListingRequestFromJSONTyped(json, false);
}

export function CreateNftMarketListingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketListingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownershipId': json['ownershipId'],
    'priceCents': json['priceCents'],
  };
}

export function CreateNftMarketListingRequestToJSON(value?: CreateNftMarketListingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownershipId': value.ownershipId,
    'priceCents': value.priceCents,
  };
}

