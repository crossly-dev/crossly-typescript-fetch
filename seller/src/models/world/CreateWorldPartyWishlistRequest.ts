import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPartyWishlistRequest {
  listingId?: string;
  slug?: string;
}

export function CreateWorldPartyWishlistRequestFromJSON(json: any): CreateWorldPartyWishlistRequest {
  return CreateWorldPartyWishlistRequestFromJSONTyped(json, false);
}

export function CreateWorldPartyWishlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPartyWishlistRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function CreateWorldPartyWishlistRequestToJSON(value?: CreateWorldPartyWishlistRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'slug': value.slug,
  };
}

