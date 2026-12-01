export interface GetPricingSoldCompResponseData {
	marketSkuId: any | null;
	condition: any | null;
	comps: any | null;
	holdCode: GetPricingSoldCompResponseDataHoldCodeEnum;
}
export enum GetPricingSoldCompResponseDataHoldCodeEnum {
	NoMarketSku = 'no_market_sku',
	MixedInventory = 'mixed_inventory'
}
export function GetPricingSoldCompResponseDataFromJSON(json: any): GetPricingSoldCompResponseData {
	return GetPricingSoldCompResponseDataFromJSONTyped(json, false);
}
export function GetPricingSoldCompResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPricingSoldCompResponseData {
	if (json == null) return json;
	return {
		'marketSkuId': json['marketSkuId'],
		'condition': json['condition'],
		'comps': json['comps'],
		'holdCode': json['holdCode'],
	};
}
export function GetPricingSoldCompResponseDataToJSON(value?: GetPricingSoldCompResponseData | null): any {
	if (value == null) return value;
	return {
		'marketSkuId': value.marketSkuId,
		'condition': value.condition,
		'comps': value.comps,
		'holdCode': value.holdCode,
	};
}
