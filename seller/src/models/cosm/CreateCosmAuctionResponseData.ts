export interface CreateCosmAuctionResponseData {
	listingId: string;
	askBaseUnits: string;
	feeBaseUnits: string;
	netBaseUnits: string;
	status: string;
}
export function CreateCosmAuctionResponseDataFromJSON(json: any): CreateCosmAuctionResponseData {
	return CreateCosmAuctionResponseDataFromJSONTyped(json, false);
}
export function CreateCosmAuctionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAuctionResponseData {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'askBaseUnits': json['askBaseUnits'],
		'feeBaseUnits': json['feeBaseUnits'],
		'netBaseUnits': json['netBaseUnits'],
		'status': json['status'],
	};
}
export function CreateCosmAuctionResponseDataToJSON(value?: CreateCosmAuctionResponseData | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'askBaseUnits': value.askBaseUnits,
		'feeBaseUnits': value.feeBaseUnits,
		'netBaseUnits': value.netBaseUnits,
		'status': value.status,
	};
}
