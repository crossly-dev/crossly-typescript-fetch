export interface CreateWorldMarketListingResponseData {
	kind: string;
	id: string;
	mode: string;
	listingId: string;
}
export function CreateWorldMarketListingResponseDataFromJSON(json: any): CreateWorldMarketListingResponseData {
	return CreateWorldMarketListingResponseDataFromJSONTyped(json, false);
}
export function CreateWorldMarketListingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMarketListingResponseData {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
		'mode': json['mode'],
		'listingId': json['listingId'],
	};
}
export function CreateWorldMarketListingResponseDataToJSON(value?: CreateWorldMarketListingResponseData | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
		'mode': value.mode,
		'listingId': value.listingId,
	};
}
