export interface GetStorefrontConsignmentConsignorResponseDataItems {
	itemId: string;
	title: string;
	image?: string | null;
	state: GetStorefrontConsignmentConsignorResponseDataItemsStateEnum;
	splitBps: number;
	minPriceCents?: number | null;
	dueAt?: string | null;
	resolvedAt?: string | null;
	resolution?: GetStorefrontConsignmentConsignorResponseDataItemsResolutionEnum;
	soldAt?: string | null;
	saleCents?: number | null;
	shareCents?: number | null;
}
export enum GetStorefrontConsignmentConsignorResponseDataItemsStateEnum {
	Active = 'active',
	Sold = 'sold',
	Ended = 'ended'
}/**
*/
export enum GetStorefrontConsignmentConsignorResponseDataItemsResolutionEnum {
	Returned = 'returned',
	Extended = 'extended',
	BoughtOut = 'bought_out',
	Donated = 'donated',
	Reduced = 'reduced'
}
export function GetStorefrontConsignmentConsignorResponseDataItemsFromJSON(json: any): GetStorefrontConsignmentConsignorResponseDataItems {
	return GetStorefrontConsignmentConsignorResponseDataItemsFromJSONTyped(json, false);
}
export function GetStorefrontConsignmentConsignorResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorResponseDataItems {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'title': json['title'],
		'image': json['image'] ?? undefined,
		'state': json['state'],
		'splitBps': json['splitBps'],
		'minPriceCents': json['minPriceCents'] ?? undefined,
		'dueAt': json['dueAt'] ?? undefined,
		'resolvedAt': json['resolvedAt'] ?? undefined,
		'resolution': json['resolution'] ?? undefined,
		'soldAt': json['soldAt'] ?? undefined,
		'saleCents': json['saleCents'] ?? undefined,
		'shareCents': json['shareCents'] ?? undefined,
	};
}
export function GetStorefrontConsignmentConsignorResponseDataItemsToJSON(value?: GetStorefrontConsignmentConsignorResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'title': value.title,
		'image': value.image,
		'state': value.state,
		'splitBps': value.splitBps,
		'minPriceCents': value.minPriceCents,
		'dueAt': value.dueAt,
		'resolvedAt': value.resolvedAt,
		'resolution': value.resolution,
		'soldAt': value.soldAt,
		'saleCents': value.saleCents,
		'shareCents': value.shareCents,
	};
}
