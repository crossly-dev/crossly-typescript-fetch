export interface GetBuyerSellerTrustResponseDataRating {
	average: number;
	count: number;
}
export function GetBuyerSellerTrustResponseDataRatingFromJSON(json: any): GetBuyerSellerTrustResponseDataRating {
	return GetBuyerSellerTrustResponseDataRatingFromJSONTyped(json, false);
}
export function GetBuyerSellerTrustResponseDataRatingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerTrustResponseDataRating {
	if (json == null) return json;
	return {
		'average': json['average'],
		'count': json['count'],
	};
}
export function GetBuyerSellerTrustResponseDataRatingToJSON(value?: GetBuyerSellerTrustResponseDataRating | null): any {
	if (value == null) return value;
	return {
		'average': value.average,
		'count': value.count,
	};
}
