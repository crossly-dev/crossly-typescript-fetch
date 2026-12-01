import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCartItemRequest {
  listingSlug: string;
  quantity?: number;
  /**
   * The option (variants[].id) on a listing with options.
   */
  listingVariantId?: string;
  /**
   * Where in Crossly World it was added, e.g. room:<publicSlug>.
   */
  via?: string;
}

export function CreateBuyerCartItemRequestFromJSON(json: any): CreateBuyerCartItemRequest {
  return CreateBuyerCartItemRequestFromJSONTyped(json, false);
}

export function CreateBuyerCartItemRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartItemRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingSlug': json['listingSlug'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'listingVariantId': !exists(json, 'listingVariantId') ? undefined : json['listingVariantId'],
    'via': !exists(json, 'via') ? undefined : json['via'],
  };
}

export function CreateBuyerCartItemRequestToJSON(value?: CreateBuyerCartItemRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingSlug': value.listingSlug,
    'quantity': value.quantity,
    'listingVariantId': value.listingVariantId,
    'via': value.via,
  };
}

