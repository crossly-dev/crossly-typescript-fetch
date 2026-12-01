export interface UpdateWorldListingHoldersOnlyResponseData {
	listingId: string;
	holdersOnly: boolean;
}
export function UpdateWorldListingHoldersOnlyResponseDataFromJSON(json: any): UpdateWorldListingHoldersOnlyResponseData {
	return UpdateWorldListingHoldersOnlyResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldListingHoldersOnlyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldListingHoldersOnlyResponseData {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'holdersOnly': json['holdersOnly'],
	};
}
export function UpdateWorldListingHoldersOnlyResponseDataToJSON(value?: UpdateWorldListingHoldersOnlyResponseData | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'holdersOnly': value.holdersOnly,
	};
}
