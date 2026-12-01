export interface CreateListingCheckDuplicateRequest {
	title?: string | null;
	images?: Array<string>;
	size?: string | null;
}
export function CreateListingCheckDuplicateRequestFromJSON(json: any): CreateListingCheckDuplicateRequest {
	return CreateListingCheckDuplicateRequestFromJSONTyped(json, false);
}
export function CreateListingCheckDuplicateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCheckDuplicateRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'images': json['images'] ?? undefined,
		'size': json['size'] ?? undefined,
	};
}
export function CreateListingCheckDuplicateRequestToJSON(value?: CreateListingCheckDuplicateRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'images': value.images,
		'size': value.size,
	};
}
