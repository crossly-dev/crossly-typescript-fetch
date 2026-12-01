export interface GetPassportResponseDataItem {
	id?: string | null;
	title?: string | null;
	imageUrl?: string | null;
	condition?: string | null;
}
export function GetPassportResponseDataItemFromJSON(json: any): GetPassportResponseDataItem {
	return GetPassportResponseDataItemFromJSONTyped(json, false);
}
export function GetPassportResponseDataItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPassportResponseDataItem {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'condition': json['condition'] ?? undefined,
	};
}
export function GetPassportResponseDataItemToJSON(value?: GetPassportResponseDataItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'condition': value.condition,
	};
}
