import { GetAnalyticOfferResponseDataKpisOffers, GetAnalyticOfferResponseDataKpisOffersFromJSON, GetAnalyticOfferResponseDataKpisOffersToJSON } from './GetAnalyticOfferResponseDataKpisOffers.ts';
export interface GetAnalyticOverviewResponseDataKpis {
	netSales: GetAnalyticOfferResponseDataKpisOffers;
	netProfit: GetAnalyticOfferResponseDataKpisOffers;
	unitsSold: GetAnalyticOfferResponseDataKpisOffers;
	asp: GetAnalyticOfferResponseDataKpisOffers;
	marginRate: GetAnalyticOfferResponseDataKpisOffers;
	sellThroughRate: GetAnalyticOfferResponseDataKpisOffers;
	medianDaysToSell: GetAnalyticOfferResponseDataKpisOffers;
	activeListings: GetAnalyticOfferResponseDataKpisOffers;
	takeRate: GetAnalyticOfferResponseDataKpisOffers;
}
export function GetAnalyticOverviewResponseDataKpisFromJSON(json: any): GetAnalyticOverviewResponseDataKpis {
	return GetAnalyticOverviewResponseDataKpisFromJSONTyped(json, false);
}
export function GetAnalyticOverviewResponseDataKpisFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponseDataKpis {
	if (json == null) return json;
	return {
		'netSales': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['netSales']),
		'netProfit': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['netProfit']),
		'unitsSold': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['unitsSold']),
		'asp': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['asp']),
		'marginRate': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['marginRate']),
		'sellThroughRate': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['sellThroughRate']),
		'medianDaysToSell': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['medianDaysToSell']),
		'activeListings': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['activeListings']),
		'takeRate': GetAnalyticOfferResponseDataKpisOffersFromJSON(json['takeRate']),
	};
}
export function GetAnalyticOverviewResponseDataKpisToJSON(value?: GetAnalyticOverviewResponseDataKpis | null): any {
	if (value == null) return value;
	return {
		'netSales': GetAnalyticOfferResponseDataKpisOffersToJSON(value.netSales),
		'netProfit': GetAnalyticOfferResponseDataKpisOffersToJSON(value.netProfit),
		'unitsSold': GetAnalyticOfferResponseDataKpisOffersToJSON(value.unitsSold),
		'asp': GetAnalyticOfferResponseDataKpisOffersToJSON(value.asp),
		'marginRate': GetAnalyticOfferResponseDataKpisOffersToJSON(value.marginRate),
		'sellThroughRate': GetAnalyticOfferResponseDataKpisOffersToJSON(value.sellThroughRate),
		'medianDaysToSell': GetAnalyticOfferResponseDataKpisOffersToJSON(value.medianDaysToSell),
		'activeListings': GetAnalyticOfferResponseDataKpisOffersToJSON(value.activeListings),
		'takeRate': GetAnalyticOfferResponseDataKpisOffersToJSON(value.takeRate),
	};
}
