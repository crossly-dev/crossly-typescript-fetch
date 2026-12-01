import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCollectionOfferResponseDataOffer {
  id: string;
  cents: number;
  expiresAt: string;
}

export function GetBuyerCollectionOfferResponseDataOfferFromJSON(json: any): GetBuyerCollectionOfferResponseDataOffer {
  return GetBuyerCollectionOfferResponseDataOfferFromJSONTyped(json, false);
}

export function GetBuyerCollectionOfferResponseDataOfferFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionOfferResponseDataOffer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'cents': json['cents'],
    'expiresAt': json['expiresAt'],
  };
}

export function GetBuyerCollectionOfferResponseDataOfferToJSON(value?: GetBuyerCollectionOfferResponseDataOffer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'cents': value.cents,
    'expiresAt': value.expiresAt,
  };
}

