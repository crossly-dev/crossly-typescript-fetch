export interface CreateBuyerAuctionRetractResponseData {
	retracted: number;
}
export function CreateBuyerAuctionRetractResponseDataFromJSON(json: any): CreateBuyerAuctionRetractResponseData {
	return CreateBuyerAuctionRetractResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerAuctionRetractResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionRetractResponseData {
	if (json == null) return json;
	return {
		'retracted': json['retracted'],
	};
}
export function CreateBuyerAuctionRetractResponseDataToJSON(value?: CreateBuyerAuctionRetractResponseData | null): any {
	if (value == null) return value;
	return {
		'retracted': value.retracted,
	};
}
