import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOfferResponseDataKpisOffersDelta,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped,
  GetAnalyticOfferResponseDataKpisOffersDeltaToJSON,
} from './GetAnalyticOfferResponseDataKpisOffersDelta.ts';

export interface GetAnalyticOfferResponseDataKpisOffers {
  value?: number | null;
  n?: number | null;
  delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}

export function GetAnalyticOfferResponseDataKpisOffersFromJSON(json: any): GetAnalyticOfferResponseDataKpisOffers {
  return GetAnalyticOfferResponseDataKpisOffersFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataKpisOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataKpisOffers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'n': !exists(json, 'n') ? undefined : json['n'],
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
  };
}

export function GetAnalyticOfferResponseDataKpisOffersToJSON(value?: GetAnalyticOfferResponseDataKpisOffers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'n': value.n,
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
  };
}

