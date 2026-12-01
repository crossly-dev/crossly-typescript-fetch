import { BuyerWholesaleOrderSheetResponseData, BuyerWholesaleOrderSheetResponseDataFromJSON, BuyerWholesaleOrderSheetResponseDataToJSON } from './BuyerWholesaleOrderSheetResponseData.ts';
export interface BuyerWholesaleOrderSheetResponse {
	data: BuyerWholesaleOrderSheetResponseData;
}
export function BuyerWholesaleOrderSheetResponseFromJSON(json: any): BuyerWholesaleOrderSheetResponse {
	return BuyerWholesaleOrderSheetResponseFromJSONTyped(json, false);
}
export function BuyerWholesaleOrderSheetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerWholesaleOrderSheetResponse {
	if (json == null) return json;
	return {
		'data': BuyerWholesaleOrderSheetResponseDataFromJSON(json['data']),
	};
}
export function BuyerWholesaleOrderSheetResponseToJSON(value?: BuyerWholesaleOrderSheetResponse | null): any {
	if (value == null) return value;
	return {
		'data': BuyerWholesaleOrderSheetResponseDataToJSON(value.data),
	};
}
