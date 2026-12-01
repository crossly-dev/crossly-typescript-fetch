export interface GetStorefrontConsignmentNeedsYouResponseDataDue {
	itemId: string;
	title: string;
	image?: string | null;
	consignorId: string;
	consignorName: string;
	dueAt: string;
	daysOver: number;
	unsoldAction: GetStorefrontConsignmentNeedsYouResponseDataDueUnsoldActionEnum;
	minPriceCents?: number | null;
}
export enum GetStorefrontConsignmentNeedsYouResponseDataDueUnsoldActionEnum {
	Reduce = 'reduce',
	Return = 'return',
	Buyout = 'buyout',
	Donate = 'donate'
}
export function GetStorefrontConsignmentNeedsYouResponseDataDueFromJSON(json: any): GetStorefrontConsignmentNeedsYouResponseDataDue {
	return GetStorefrontConsignmentNeedsYouResponseDataDueFromJSONTyped(json, false);
}
export function GetStorefrontConsignmentNeedsYouResponseDataDueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentNeedsYouResponseDataDue {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'title': json['title'],
		'image': json['image'] ?? undefined,
		'consignorId': json['consignorId'],
		'consignorName': json['consignorName'],
		'dueAt': json['dueAt'],
		'daysOver': json['daysOver'],
		'unsoldAction': json['unsoldAction'],
		'minPriceCents': json['minPriceCents'] ?? undefined,
	};
}
export function GetStorefrontConsignmentNeedsYouResponseDataDueToJSON(value?: GetStorefrontConsignmentNeedsYouResponseDataDue | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'title': value.title,
		'image': value.image,
		'consignorId': value.consignorId,
		'consignorName': value.consignorName,
		'dueAt': value.dueAt,
		'daysOver': value.daysOver,
		'unsoldAction': value.unsoldAction,
		'minPriceCents': value.minPriceCents,
	};
}
