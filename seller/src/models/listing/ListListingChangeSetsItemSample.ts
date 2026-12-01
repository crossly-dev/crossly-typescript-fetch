export interface ListListingChangeSetsItemSample {
	listingId: string;
	title?: string | null;
}
export function ListListingChangeSetsItemSampleFromJSON(json: any): ListListingChangeSetsItemSample {
	return ListListingChangeSetsItemSampleFromJSONTyped(json, false);
}
export function ListListingChangeSetsItemSampleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingChangeSetsItemSample {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'title': json['title'] ?? undefined,
	};
}
export function ListListingChangeSetsItemSampleToJSON(value?: ListListingChangeSetsItemSample | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'title': value.title,
	};
}
