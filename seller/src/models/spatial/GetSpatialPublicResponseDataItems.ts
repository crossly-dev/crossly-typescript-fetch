export interface GetSpatialPublicResponseDataItems {
	id: string;
	title: string;
	imageUrl?: string | null;
	marketTagged: boolean;
}
export function GetSpatialPublicResponseDataItemsFromJSON(json: any): GetSpatialPublicResponseDataItems {
	return GetSpatialPublicResponseDataItemsFromJSONTyped(json, false);
}
export function GetSpatialPublicResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'marketTagged': json['marketTagged'],
	};
}
export function GetSpatialPublicResponseDataItemsToJSON(value?: GetSpatialPublicResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'marketTagged': value.marketTagged,
	};
}
