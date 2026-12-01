export interface CreateListingIssueDismissResponseData {
	key: string;
	/** ISO; null = dismissed for good. */
	until?: string | null;
}
export function CreateListingIssueDismissResponseDataFromJSON(json: any): CreateListingIssueDismissResponseData {
	return CreateListingIssueDismissResponseDataFromJSONTyped(json, false);
}
export function CreateListingIssueDismissResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingIssueDismissResponseData {
	if (json == null) return json;
	return {
		'key': json['key'],
		'until': json['until'] ?? undefined,
	};
}
export function CreateListingIssueDismissResponseDataToJSON(value?: CreateListingIssueDismissResponseData | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'until': value.until,
	};
}
