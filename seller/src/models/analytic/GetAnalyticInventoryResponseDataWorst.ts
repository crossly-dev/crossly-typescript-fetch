export interface GetAnalyticInventoryResponseDataWorst {
	inventoryItemId: string;
	listingId?: string | null;
	title: string;
	imageUrl?: string | null;
	daysListed?: number | null;
	costCents?: number | null;
	listedPriceCents?: number | null;
	views?: number | null;
	favorites?: number | null;
	bucket: GetAnalyticInventoryResponseDataWorstBucketEnum;
}
export enum GetAnalyticInventoryResponseDataWorstBucketEnum {
	Unlisted = 'unlisted',
	Lt7 = 'lt7',
	D730 = 'd7_30',
	D3090 = 'd30_90',
	Gt90 = 'gt90'
}
export function GetAnalyticInventoryResponseDataWorstFromJSON(json: any): GetAnalyticInventoryResponseDataWorst {
	return GetAnalyticInventoryResponseDataWorstFromJSONTyped(json, false);
}
export function GetAnalyticInventoryResponseDataWorstFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataWorst {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'listingId': json['listingId'] ?? undefined,
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'daysListed': json['daysListed'] ?? undefined,
		'costCents': json['costCents'] ?? undefined,
		'listedPriceCents': json['listedPriceCents'] ?? undefined,
		'views': json['views'] ?? undefined,
		'favorites': json['favorites'] ?? undefined,
		'bucket': json['bucket'],
	};
}
export function GetAnalyticInventoryResponseDataWorstToJSON(value?: GetAnalyticInventoryResponseDataWorst | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'listingId': value.listingId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'daysListed': value.daysListed,
		'costCents': value.costCents,
		'listedPriceCents': value.listedPriceCents,
		'views': value.views,
		'favorites': value.favorites,
		'bucket': value.bucket,
	};
}
