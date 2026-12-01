import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerOfferResponseDataOffer,
  CreateBuyerOfferResponseDataOfferFromJSON,
  CreateBuyerOfferResponseDataOfferFromJSONTyped,
  CreateBuyerOfferResponseDataOfferToJSON,
} from './CreateBuyerOfferResponseDataOffer.ts';

export interface CreateBuyerOfferResponseData {
  ok: boolean;
  offer: CreateBuyerOfferResponseDataOffer;
}

export function CreateBuyerOfferResponseDataFromJSON(json: any): CreateBuyerOfferResponseData {
  return CreateBuyerOfferResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerOfferResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'offer': CreateBuyerOfferResponseDataOfferFromJSON(json['offer']),
  };
}

export function CreateBuyerOfferResponseDataToJSON(value?: CreateBuyerOfferResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'offer': CreateBuyerOfferResponseDataOfferToJSON(value.offer),
  };
}

