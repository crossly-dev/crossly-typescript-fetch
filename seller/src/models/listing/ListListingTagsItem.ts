export interface ListListingTagsItem {
	tag: string;
	count: number;
}
export function ListListingTagsItemFromJSON(json: any): ListListingTagsItem {
	return ListListingTagsItemFromJSONTyped(json, false);
}
export function ListListingTagsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingTagsItem {
	if (json == null) return json;
	return {
		'tag': json['tag'],
		'count': json['count'],
	};
}
export function ListListingTagsItemToJSON(value?: ListListingTagsItem | null): any {
	if (value == null) return value;
	return {
		'tag': value.tag,
		'count': value.count,
	};
}
