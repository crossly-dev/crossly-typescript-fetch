import { exists, mapValues } from '../../runtime.ts';
import {
  GetOfferResponseOffers,
  GetOfferResponseOffersFromJSON,
  GetOfferResponseOffersFromJSONTyped,
  GetOfferResponseOffersToJSON,
} from './GetOfferResponseOffers.ts';

export interface GetOfferResponse {
  offers: Array<GetOfferResponseOffers>;
}

export function GetOfferResponseFromJSON(json: any): GetOfferResponse {
  return GetOfferResponseFromJSONTyped(json, false);
}

export function GetOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offers': ((json['offers'] as Array<any>).map(GetOfferResponseOffersFromJSON)),
  };
}

export function GetOfferResponseToJSON(value?: GetOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offers': ((value.offers as Array<any>).map(GetOfferResponseOffersToJSON)),
  };
}

