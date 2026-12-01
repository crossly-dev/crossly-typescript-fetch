export interface GetAnalyticMarketplaceByPlatformResponseDataAtRisk {
	listingId: string;
	title: string;
	daysLive: number;
	views?: number | null;
	favorites?: number | null;
	priceCents?: number | null;
}
export function GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataAtRisk {
	return GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseDataAtRiskFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataAtRisk {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'],
		'daysLive': json['daysLive'],
		'views': json['views'] ?? undefined,
		'favorites': json['favorites'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
	};
}
export function GetAnalyticMarketplaceByPlatformResponseDataAtRiskToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataAtRisk | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'daysLive': value.daysLive,
		'views': value.views,
		'favorites': value.favorites,
		'priceCents': value.priceCents,
	};
}
