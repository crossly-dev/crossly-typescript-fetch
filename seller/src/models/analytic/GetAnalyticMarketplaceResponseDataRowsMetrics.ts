import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticMarketplaceResponseDataRowsMetrics {
  netSales: { [key: string]: any; };
  netProfit: { [key: string]: any; };
  unitsSold: { [key: string]: any; };
  asp: { [key: string]: any; };
  marginRate: { [key: string]: any; };
  sellThroughRate: { [key: string]: any; };
  medianDaysToSell: { [key: string]: any; };
  takeRate: { [key: string]: any; };
  shippingSubsidy: { [key: string]: any; };
  cancelRate: { [key: string]: any; };
  returnRate: { [key: string]: any; };
  offerAcceptRate: { [key: string]: any; };
  avgOfferPctOfAsk: { [key: string]: any; };
  favoriteRate: { [key: string]: any; };
  viewsPerListingDay: { [key: string]: any; };
}

export function GetAnalyticMarketplaceResponseDataRowsMetricsFromJSON(json: any): GetAnalyticMarketplaceResponseDataRowsMetrics {
  return GetAnalyticMarketplaceResponseDataRowsMetricsFromJSONTyped(json, false);
}

export function GetAnalyticMarketplaceResponseDataRowsMetricsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataRowsMetrics {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'netSales': json['netSales'],
    'netProfit': json['netProfit'],
    'unitsSold': json['unitsSold'],
    'asp': json['asp'],
    'marginRate': json['marginRate'],
    'sellThroughRate': json['sellThroughRate'],
    'medianDaysToSell': json['medianDaysToSell'],
    'takeRate': json['takeRate'],
    'shippingSubsidy': json['shippingSubsidy'],
    'cancelRate': json['cancelRate'],
    'returnRate': json['returnRate'],
    'offerAcceptRate': json['offerAcceptRate'],
    'avgOfferPctOfAsk': json['avgOfferPctOfAsk'],
    'favoriteRate': json['favoriteRate'],
    'viewsPerListingDay': json['viewsPerListingDay'],
  };
}

export function GetAnalyticMarketplaceResponseDataRowsMetricsToJSON(value?: GetAnalyticMarketplaceResponseDataRowsMetrics | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'netSales': value.netSales,
    'netProfit': value.netProfit,
    'unitsSold': value.unitsSold,
    'asp': value.asp,
    'marginRate': value.marginRate,
    'sellThroughRate': value.sellThroughRate,
    'medianDaysToSell': value.medianDaysToSell,
    'takeRate': value.takeRate,
    'shippingSubsidy': value.shippingSubsidy,
    'cancelRate': value.cancelRate,
    'returnRate': value.returnRate,
    'offerAcceptRate': value.offerAcceptRate,
    'avgOfferPctOfAsk': value.avgOfferPctOfAsk,
    'favoriteRate': value.favoriteRate,
    'viewsPerListingDay': value.viewsPerListingDay,
  };
}

