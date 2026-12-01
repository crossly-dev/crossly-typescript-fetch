import { GetBuyerMarketPurchaseOptionResponseDataGradingRuns, GetBuyerMarketPurchaseOptionResponseDataGradingRunsFromJSON, GetBuyerMarketPurchaseOptionResponseDataGradingRunsToJSON } from './GetBuyerMarketPurchaseOptionResponseDataGradingRuns.ts';
export interface GetBuyerMarketPurchaseOptionResponseData {
	vaultStock: boolean;
	fastShipCents: number;
	gradingRuns: Array<GetBuyerMarketPurchaseOptionResponseDataGradingRuns>;
}
export function GetBuyerMarketPurchaseOptionResponseDataFromJSON(json: any): GetBuyerMarketPurchaseOptionResponseData {
	return GetBuyerMarketPurchaseOptionResponseDataFromJSONTyped(json, false);
}
export function GetBuyerMarketPurchaseOptionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerMarketPurchaseOptionResponseData {
	if (json == null) return json;
	return {
		'vaultStock': json['vaultStock'],
		'fastShipCents': json['fastShipCents'],
		'gradingRuns': ((json['gradingRuns'] as Array<any>).map(GetBuyerMarketPurchaseOptionResponseDataGradingRunsFromJSON)),
	};
}
export function GetBuyerMarketPurchaseOptionResponseDataToJSON(value?: GetBuyerMarketPurchaseOptionResponseData | null): any {
	if (value == null) return value;
	return {
		'vaultStock': value.vaultStock,
		'fastShipCents': value.fastShipCents,
		'gradingRuns': ((value.gradingRuns as Array<any>).map(GetBuyerMarketPurchaseOptionResponseDataGradingRunsToJSON)),
	};
}
