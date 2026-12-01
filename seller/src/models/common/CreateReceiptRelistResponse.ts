export interface CreateReceiptRelistResponse {
	listingId: string;
	created: boolean;
}
export function CreateReceiptRelistResponseFromJSON(json: any): CreateReceiptRelistResponse {
	return CreateReceiptRelistResponseFromJSONTyped(json, false);
}
export function CreateReceiptRelistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReceiptRelistResponse {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'created': json['created'],
	};
}
export function CreateReceiptRelistResponseToJSON(value?: CreateReceiptRelistResponse | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'created': value.created,
	};
}
