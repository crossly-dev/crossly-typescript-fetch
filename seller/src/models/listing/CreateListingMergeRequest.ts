export interface CreateListingMergeRequest {
	keepListingId: string;
	mergeListingIds: Array<string>;
}
export function CreateListingMergeRequestFromJSON(json: any): CreateListingMergeRequest {
	return CreateListingMergeRequestFromJSONTyped(json, false);
}
export function CreateListingMergeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMergeRequest {
	if (json == null) return json;
	return {
		'keepListingId': json['keepListingId'],
		'mergeListingIds': json['mergeListingIds'],
	};
}
export function CreateListingMergeRequestToJSON(value?: CreateListingMergeRequest | null): any {
	if (value == null) return value;
	return {
		'keepListingId': value.keepListingId,
		'mergeListingIds': value.mergeListingIds,
	};
}
