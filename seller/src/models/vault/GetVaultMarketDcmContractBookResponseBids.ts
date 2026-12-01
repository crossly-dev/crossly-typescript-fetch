export interface GetVaultMarketDcmContractBookResponseBids {
	price: number;
	size: number;
}
export function GetVaultMarketDcmContractBookResponseBidsFromJSON(json: any): GetVaultMarketDcmContractBookResponseBids {
	return GetVaultMarketDcmContractBookResponseBidsFromJSONTyped(json, false);
}
export function GetVaultMarketDcmContractBookResponseBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketDcmContractBookResponseBids {
	if (json == null) return json;
	return {
		'price': json['price'],
		'size': json['size'],
	};
}
export function GetVaultMarketDcmContractBookResponseBidsToJSON(value?: GetVaultMarketDcmContractBookResponseBids | null): any {
	if (value == null) return value;
	return {
		'price': value.price,
		'size': value.size,
	};
}
