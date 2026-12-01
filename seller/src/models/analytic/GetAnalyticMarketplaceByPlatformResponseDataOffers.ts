export interface GetAnalyticMarketplaceByPlatformResponseDataOffers {
	received: number;
	accepted: number;
	declined: number;
	countered: number;
	avgPctOfAsk?: number | null;
	medianResponseMinutes?: number | null;
}
export function GetAnalyticMarketplaceByPlatformResponseDataOffersFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataOffers {
	return GetAnalyticMarketplaceByPlatformResponseDataOffersFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseDataOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataOffers {
	if (json == null) return json;
	return {
		'received': json['received'],
		'accepted': json['accepted'],
		'declined': json['declined'],
		'countered': json['countered'],
		'avgPctOfAsk': json['avgPctOfAsk'] ?? undefined,
		'medianResponseMinutes': json['medianResponseMinutes'] ?? undefined,
	};
}
export function GetAnalyticMarketplaceByPlatformResponseDataOffersToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataOffers | null): any {
	if (value == null) return value;
	return {
		'received': value.received,
		'accepted': value.accepted,
		'declined': value.declined,
		'countered': value.countered,
		'avgPctOfAsk': value.avgPctOfAsk,
		'medianResponseMinutes': value.medianResponseMinutes,
	};
}
