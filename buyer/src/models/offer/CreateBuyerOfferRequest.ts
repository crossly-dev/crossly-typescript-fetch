import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOfferRequest {
  listingSlug: string;
  amountCents: number;
  message?: string;
}

export function CreateBuyerOfferRequestFromJSON(json: any): CreateBuyerOfferRequest {
  return CreateBuyerOfferRequestFromJSONTyped(json, false);
}

export function CreateBuyerOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingSlug': json['listingSlug'],
    'amountCents': json['amountCents'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateBuyerOfferRequestToJSON(value?: CreateBuyerOfferRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingSlug': value.listingSlug,
    'amountCents': value.amountCents,
    'message': value.message,
  };
}

