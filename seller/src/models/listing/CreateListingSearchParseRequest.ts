export interface CreateListingSearchParseRequest {
	q: string;
}
export function CreateListingSearchParseRequestFromJSON(json: any): CreateListingSearchParseRequest {
	return CreateListingSearchParseRequestFromJSONTyped(json, false);
}
export function CreateListingSearchParseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingSearchParseRequest {
	if (json == null) return json;
	return {
		'q': json['q'],
	};
}
export function CreateListingSearchParseRequestToJSON(value?: CreateListingSearchParseRequest | null): any {
	if (value == null) return value;
	return {
		'q': value.q,
	};
}
