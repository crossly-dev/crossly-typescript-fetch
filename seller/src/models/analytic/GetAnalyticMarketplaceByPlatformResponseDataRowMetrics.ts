import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales,
  GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON,
  GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSONTyped,
  GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON,
} from './GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales.ts';

export interface GetAnalyticMarketplaceByPlatformResponseDataRowMetrics {
  netSales: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  netProfit: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  unitsSold: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  asp: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  marginRate: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  sellThroughRate: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  medianDaysToSell: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  takeRate: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  shippingSubsidy: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  cancelRate: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  returnRate: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  offerAcceptRate: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  avgOfferPctOfAsk: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  favoriteRate: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
  viewsPerListingDay: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales;
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataRowMetrics {
  return GetAnalyticMarketplaceByPlatformResponseDataRowMetricsFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataRowMetrics {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'netSales': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['netSales']),
    'netProfit': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['netProfit']),
    'unitsSold': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['unitsSold']),
    'asp': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['asp']),
    'marginRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['marginRate']),
    'sellThroughRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['sellThroughRate']),
    'medianDaysToSell': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['medianDaysToSell']),
    'takeRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['takeRate']),
    'shippingSubsidy': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['shippingSubsidy']),
    'cancelRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['cancelRate']),
    'returnRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['returnRate']),
    'offerAcceptRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['offerAcceptRate']),
    'avgOfferPctOfAsk': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['avgOfferPctOfAsk']),
    'favoriteRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['favoriteRate']),
    'viewsPerListingDay': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json['viewsPerListingDay']),
  };
}

export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataRowMetrics | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'netSales': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.netSales),
    'netProfit': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.netProfit),
    'unitsSold': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.unitsSold),
    'asp': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.asp),
    'marginRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.marginRate),
    'sellThroughRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.sellThroughRate),
    'medianDaysToSell': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.medianDaysToSell),
    'takeRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.takeRate),
    'shippingSubsidy': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.shippingSubsidy),
    'cancelRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.cancelRate),
    'returnRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.returnRate),
    'offerAcceptRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.offerAcceptRate),
    'avgOfferPctOfAsk': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.avgOfferPctOfAsk),
    'favoriteRate': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.favoriteRate),
    'viewsPerListingDay': GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value.viewsPerListingDay),
  };
}

