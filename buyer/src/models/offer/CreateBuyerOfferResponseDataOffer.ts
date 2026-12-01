import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOfferResponseDataOffer {
  id: string;
  platformListingId: string;
  buyerUserId: string;
  amountCents: number;
  status: string;
  message?: string | null;
}

export function CreateBuyerOfferResponseDataOfferFromJSON(json: any): CreateBuyerOfferResponseDataOffer {
  return CreateBuyerOfferResponseDataOfferFromJSONTyped(json, false);
}

export function CreateBuyerOfferResponseDataOfferFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferResponseDataOffer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platformListingId': json['platformListingId'],
    'buyerUserId': json['buyerUserId'],
    'amountCents': json['amountCents'],
    'status': json['status'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateBuyerOfferResponseDataOfferToJSON(value?: CreateBuyerOfferResponseDataOffer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platformListingId': value.platformListingId,
    'buyerUserId': value.buyerUserId,
    'amountCents': value.amountCents,
    'status': value.status,
    'message': value.message,
  };
}

