import { GetBuyerPurchaseReturnResponseDataReasons, GetBuyerPurchaseReturnResponseDataReasonsFromJSON, GetBuyerPurchaseReturnResponseDataReasonsToJSON } from './GetBuyerPurchaseReturnResponseDataReasons.ts';
export interface GetBuyerPurchaseReturnResponseData {
	terms: { [key: string]: any; };
	reasons: Array<GetBuyerPurchaseReturnResponseDataReasons>;
	existing?: { [key: string]: any; } | null;
}
export function GetBuyerPurchaseReturnResponseDataFromJSON(json: any): GetBuyerPurchaseReturnResponseData {
	return GetBuyerPurchaseReturnResponseDataFromJSONTyped(json, false);
}
export function GetBuyerPurchaseReturnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseReturnResponseData {
	if (json == null) return json;
	return {
		'terms': json['terms'],
		'reasons': ((json['reasons'] as Array<any>).map(GetBuyerPurchaseReturnResponseDataReasonsFromJSON)),
		'existing': json['existing'] ?? undefined,
	};
}
export function GetBuyerPurchaseReturnResponseDataToJSON(value?: GetBuyerPurchaseReturnResponseData | null): any {
	if (value == null) return value;
	return {
		'terms': value.terms,
		'reasons': ((value.reasons as Array<any>).map(GetBuyerPurchaseReturnResponseDataReasonsToJSON)),
		'existing': value.existing,
	};
}
