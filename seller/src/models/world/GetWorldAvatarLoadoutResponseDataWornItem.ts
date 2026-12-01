export interface GetWorldAvatarLoadoutResponseDataWornItem {
	title: string;
	imageUrl?: string | null;
	marketSkuId?: string | null;
	marketVariantId?: string | null;
	identifiers: Array<{ [key: string]: any; }>;
}
export function GetWorldAvatarLoadoutResponseDataWornItemFromJSON(json: any): GetWorldAvatarLoadoutResponseDataWornItem {
	return GetWorldAvatarLoadoutResponseDataWornItemFromJSONTyped(json, false);
}
export function GetWorldAvatarLoadoutResponseDataWornItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarLoadoutResponseDataWornItem {
	if (json == null) return json;
	return {
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'marketSkuId': json['marketSkuId'] ?? undefined,
		'marketVariantId': json['marketVariantId'] ?? undefined,
		'identifiers': json['identifiers'],
	};
}
export function GetWorldAvatarLoadoutResponseDataWornItemToJSON(value?: GetWorldAvatarLoadoutResponseDataWornItem | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'imageUrl': value.imageUrl,
		'marketSkuId': value.marketSkuId,
		'marketVariantId': value.marketVariantId,
		'identifiers': value.identifiers,
	};
}
