export interface CreateListingIssueDismissRequest {
	/** Accepts 7 | 30, or "7" | "30" | "forever". */
	days: any | null;
}
export function CreateListingIssueDismissRequestFromJSON(json: any): CreateListingIssueDismissRequest {
	return CreateListingIssueDismissRequestFromJSONTyped(json, false);
}
export function CreateListingIssueDismissRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueDismissRequest {
	if (json == null) return json;
	return {
		'days': json['days'],
	};
}
export function CreateListingIssueDismissRequestToJSON(value?: CreateListingIssueDismissRequest | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
	};
}
