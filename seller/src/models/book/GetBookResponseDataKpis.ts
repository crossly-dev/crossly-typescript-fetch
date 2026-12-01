import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticOfferResponseDataKpisOffers,
  GetAnalyticOfferResponseDataKpisOffersFromJSON,
  GetAnalyticOfferResponseDataKpisOffersFromJSONTyped,
  GetAnalyticOfferResponseDataKpisOffersToJSON,
} from '../analytic/GetAnalyticOfferResponseDataKpisOffers.ts';

export interface GetBookResponseDataKpis {
  netSales: GetAnalyticOfferResponseDataKpisOffers;
  netProfit: GetAnalyticOfferResponseDataKpisOffers;
  marginRate: GetAnalyticOfferResponseDataKpisOffers;
  grossSales: GetAnalyticOfferResponseDataKpisOffers;
  refunds: GetAnalyticOfferResponseDataKpisOffers;
  grossProfit: GetAnalyticOfferResponseDataKpisOffers;
  setAside: GetAnalyticOfferResponseDataKpisOffers;
}

export function GetBookResponseDataKpisFromJSON(json: any): GetBookResponseDataKpis {
  return GetBookResponseDataKpisFromJSONTyped(json, false);
}

export function GetBookResponseDataKpisFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataKpis {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'netSales': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['netSales']),
    'netProfit': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['netProfit']),
    'marginRate': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['marginRate']),
    'grossSales': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['grossSales']),
    'refunds': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['refunds']),
    'grossProfit': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['grossProfit']),
    'setAside': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['setAside']),
  };
}

export function GetBookResponseDataKpisToJSON(value?: GetBookResponseDataKpis | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'netSales': GetAnalyticOfferResponseDataKpisOffersToJSON(value.netSales),
    'netProfit': GetAnalyticOfferResponseDataKpisOffersToJSON(value.netProfit),
    'marginRate': GetAnalyticOfferResponseDataKpisOffersToJSON(value.marginRate),
    'grossSales': GetAnalyticOfferResponseDataKpisOffersToJSON(value.grossSales),
    'refunds': GetAnalyticOfferResponseDataKpisOffersToJSON(value.refunds),
    'grossProfit': GetAnalyticOfferResponseDataKpisOffersToJSON(value.grossProfit),
    'setAside': GetAnalyticOfferResponseDataKpisOffersToJSON(value.setAside),
  };
}

