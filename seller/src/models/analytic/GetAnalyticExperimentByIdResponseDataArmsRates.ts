export interface GetAnalyticExperimentByIdResponseDataArmsRates {
	sale?: number | null;
	favoriteRate?: number | null;
	viewToOfferRate?: number | null;
	viewsPerDay?: number | null;
	favoritesPerDay?: number | null;
	offersPerDay?: number | null;
}
export function GetAnalyticExperimentByIdResponseDataArmsRatesFromJSON(json: any): GetAnalyticExperimentByIdResponseDataArmsRates {
	return GetAnalyticExperimentByIdResponseDataArmsRatesFromJSONTyped(json, false);
}
export function GetAnalyticExperimentByIdResponseDataArmsRatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticExperimentByIdResponseDataArmsRates {
	if (json == null) return json;
	return {
		'sale': json['sale'] ?? undefined,
		'favoriteRate': json['favorite_rate'] ?? undefined,
		'viewToOfferRate': json['view_to_offer_rate'] ?? undefined,
		'viewsPerDay': json['views_per_day'] ?? undefined,
		'favoritesPerDay': json['favorites_per_day'] ?? undefined,
		'offersPerDay': json['offers_per_day'] ?? undefined,
	};
}
export function GetAnalyticExperimentByIdResponseDataArmsRatesToJSON(value?: GetAnalyticExperimentByIdResponseDataArmsRates | null): any {
	if (value == null) return value;
	return {
		'sale': value.sale,
		'favorite_rate': value.favoriteRate,
		'view_to_offer_rate': value.viewToOfferRate,
		'views_per_day': value.viewsPerDay,
		'favorites_per_day': value.favoritesPerDay,
		'offers_per_day': value.offersPerDay,
	};
}
