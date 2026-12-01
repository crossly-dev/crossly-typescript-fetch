import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOfferResponseDataKpisOffers,
  GetAnalyticOfferResponseDataKpisOffersFromJSON,
  GetAnalyticOfferResponseDataKpisOffersFromJSONTyped,
  GetAnalyticOfferResponseDataKpisOffersToJSON,
} from './GetAnalyticOfferResponseDataKpisOffers.ts';

export interface GetAnalyticOfferResponseDataKpis {
  offers: GetAnalyticOfferResponseDataKpisOffers;
  offerAcceptRate: GetAnalyticOfferResponseDataKpisOffers;
  avgOfferPctOfAsk: GetAnalyticOfferResponseDataKpisOffers;
  offersSent: GetAnalyticOfferResponseDataKpisOffers;
  offerConvertRate: GetAnalyticOfferResponseDataKpisOffers;
  offerGrossSales: GetAnalyticOfferResponseDataKpisOffers;
  offerNetProfit: GetAnalyticOfferResponseDataKpisOffers;
  offerDiscountGiven: GetAnalyticOfferResponseDataKpisOffers;
}

export function GetAnalyticOfferResponseDataKpisFromJSON(json: any): GetAnalyticOfferResponseDataKpis {
  return GetAnalyticOfferResponseDataKpisFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataKpisFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataKpis {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offers': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['offers']),
    'offerAcceptRate': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['offerAcceptRate']),
    'avgOfferPctOfAsk': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['avgOfferPctOfAsk']),
    'offersSent': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['offersSent']),
    'offerConvertRate': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['offerConvertRate']),
    'offerGrossSales': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['offerGrossSales']),
    'offerNetProfit': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['offerNetProfit']),
    'offerDiscountGiven': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['offerDiscountGiven']),
  };
}

export function GetAnalyticOfferResponseDataKpisToJSON(value?: GetAnalyticOfferResponseDataKpis | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offers': GetAnalyticOfferResponseDataKpisOffersToJSON(value.offers),
    'offerAcceptRate': GetAnalyticOfferResponseDataKpisOffersToJSON(value.offerAcceptRate),
    'avgOfferPctOfAsk': GetAnalyticOfferResponseDataKpisOffersToJSON(value.avgOfferPctOfAsk),
    'offersSent': GetAnalyticOfferResponseDataKpisOffersToJSON(value.offersSent),
    'offerConvertRate': GetAnalyticOfferResponseDataKpisOffersToJSON(value.offerConvertRate),
    'offerGrossSales': GetAnalyticOfferResponseDataKpisOffersToJSON(value.offerGrossSales),
    'offerNetProfit': GetAnalyticOfferResponseDataKpisOffersToJSON(value.offerNetProfit),
    'offerDiscountGiven': GetAnalyticOfferResponseDataKpisOffersToJSON(value.offerDiscountGiven),
  };
}

