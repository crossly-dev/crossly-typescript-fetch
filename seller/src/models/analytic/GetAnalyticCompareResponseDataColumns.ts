export interface GetAnalyticCompareResponseDataColumns {
	listingId: string;
	title: string;
	imageUrl?: string | null;
	priceCents?: number | null;
	status: string;
	photoCount: number;
	titleLength: number;
	descriptionLength: number;
	qualityScore: number;
	channels: Array<string>;
	daysListed?: number | null;
	views?: number | null;
	favorites?: number | null;
	offers: number;
	favoriteRate?: number | null;
	viewToOfferRate?: number | null;
	sold: boolean;
	daysToSell?: number | null;
	netProfitCents?: number | null;
	viewsPerDay?: number | null;
}
export function GetAnalyticCompareResponseDataColumnsFromJSON(json: any): GetAnalyticCompareResponseDataColumns {
	return GetAnalyticCompareResponseDataColumnsFromJSONTyped(json, false);
}
export function GetAnalyticCompareResponseDataColumnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponseDataColumns {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'status': json['status'],
		'photoCount': json['photoCount'],
		'titleLength': json['titleLength'],
		'descriptionLength': json['descriptionLength'],
		'qualityScore': json['qualityScore'],
		'channels': json['channels'],
		'daysListed': json['daysListed'] ?? undefined,
		'views': json['views'] ?? undefined,
		'favorites': json['favorites'] ?? undefined,
		'offers': json['offers'],
		'favoriteRate': json['favoriteRate'] ?? undefined,
		'viewToOfferRate': json['viewToOfferRate'] ?? undefined,
		'sold': json['sold'],
		'daysToSell': json['daysToSell'] ?? undefined,
		'netProfitCents': json['netProfitCents'] ?? undefined,
		'viewsPerDay': json['viewsPerDay'] ?? undefined,
	};
}
export function GetAnalyticCompareResponseDataColumnsToJSON(value?: GetAnalyticCompareResponseDataColumns | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'status': value.status,
		'photoCount': value.photoCount,
		'titleLength': value.titleLength,
		'descriptionLength': value.descriptionLength,
		'qualityScore': value.qualityScore,
		'channels': value.channels,
		'daysListed': value.daysListed,
		'views': value.views,
		'favorites': value.favorites,
		'offers': value.offers,
		'favoriteRate': value.favoriteRate,
		'viewToOfferRate': value.viewToOfferRate,
		'sold': value.sold,
		'daysToSell': value.daysToSell,
		'netProfitCents': value.netProfitCents,
		'viewsPerDay': value.viewsPerDay,
	};
}
