export interface CreateNftMarketListingConfirmSaleRequest {
	buyerUserId: string;
	txSig: string;
}
export function CreateNftMarketListingConfirmSaleRequestFromJSON(json: any): CreateNftMarketListingConfirmSaleRequest {
	return CreateNftMarketListingConfirmSaleRequestFromJSONTyped(json, false);
}
export function CreateNftMarketListingConfirmSaleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketListingConfirmSaleRequest {
	if (json == null) return json;
	return {
		'buyerUserId': json['buyerUserId'],
		'txSig': json['txSig'],
	};
}
export function CreateNftMarketListingConfirmSaleRequestToJSON(value?: CreateNftMarketListingConfirmSaleRequest | null): any {
	if (value == null) return value;
	return {
		'buyerUserId': value.buyerUserId,
		'txSig': value.txSig,
	};
}
