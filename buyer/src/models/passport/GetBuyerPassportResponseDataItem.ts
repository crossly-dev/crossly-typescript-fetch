export interface GetBuyerPassportResponseDataItem {
	title?: string | null;
	brand?: string | null;
	imageUrl?: string | null;
	photos: Array<string>;
	condition?: string | null;
}
export function GetBuyerPassportResponseDataItemFromJSON(json: any): GetBuyerPassportResponseDataItem {
	return GetBuyerPassportResponseDataItemFromJSONTyped(json, false);
}
export function GetBuyerPassportResponseDataItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseDataItem {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'photos': json['photos'],
		'condition': json['condition'] ?? undefined,
	};
}
export function GetBuyerPassportResponseDataItemToJSON(value?: GetBuyerPassportResponseDataItem | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'brand': value.brand,
		'imageUrl': value.imageUrl,
		'photos': value.photos,
		'condition': value.condition,
	};
}
