import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerWishlistRequest {
  name: string;
}

export function CreateBuyerWishlistRequestFromJSON(json: any): CreateBuyerWishlistRequest {
  return CreateBuyerWishlistRequestFromJSONTyped(json, false);
}

export function CreateBuyerWishlistRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWishlistRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
  };
}

export function CreateBuyerWishlistRequestToJSON(value?: CreateBuyerWishlistRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

