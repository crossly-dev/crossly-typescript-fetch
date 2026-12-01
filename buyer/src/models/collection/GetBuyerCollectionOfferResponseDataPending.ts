import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCollectionOfferResponseDataPending {
  id: string;
  cents: number;
  status: string;
}

export function GetBuyerCollectionOfferResponseDataPendingFromJSON(json: any): GetBuyerCollectionOfferResponseDataPending {
  return GetBuyerCollectionOfferResponseDataPendingFromJSONTyped(json, false);
}

export function GetBuyerCollectionOfferResponseDataPendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionOfferResponseDataPending {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'cents': json['cents'],
    'status': json['status'],
  };
}

export function GetBuyerCollectionOfferResponseDataPendingToJSON(value?: GetBuyerCollectionOfferResponseDataPending | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'cents': value.cents,
    'status': value.status,
  };
}

