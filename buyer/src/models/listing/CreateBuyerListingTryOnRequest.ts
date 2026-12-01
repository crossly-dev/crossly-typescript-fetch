import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerListingTryOnRequest {
  confirmSelfAdult: boolean;
  photo?: string;
  reuseLastPhoto?: boolean;
}

export function CreateBuyerListingTryOnRequestFromJSON(json: any): CreateBuyerListingTryOnRequest {
  return CreateBuyerListingTryOnRequestFromJSONTyped(json, false);
}

export function CreateBuyerListingTryOnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingTryOnRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'confirmSelfAdult': json['confirmSelfAdult'],
    'photo': !exists(json, 'photo') ? undefined : json['photo'],
    'reuseLastPhoto': !exists(json, 'reuseLastPhoto') ? undefined : json['reuseLastPhoto'],
  };
}

export function CreateBuyerListingTryOnRequestToJSON(value?: CreateBuyerListingTryOnRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'confirmSelfAdult': value.confirmSelfAdult,
    'photo': value.photo,
    'reuseLastPhoto': value.reuseLastPhoto,
  };
}

