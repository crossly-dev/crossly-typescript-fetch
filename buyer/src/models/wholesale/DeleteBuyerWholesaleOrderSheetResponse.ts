import { DeleteBuyerWholesaleOrderSheetResponseData, DeleteBuyerWholesaleOrderSheetResponseDataFromJSON, DeleteBuyerWholesaleOrderSheetResponseDataToJSON } from './DeleteBuyerWholesaleOrderSheetResponseData.ts';
export interface DeleteBuyerWholesaleOrderSheetResponse {
	data: DeleteBuyerWholesaleOrderSheetResponseData;
}
export function DeleteBuyerWholesaleOrderSheetResponseFromJSON(json: any): DeleteBuyerWholesaleOrderSheetResponse {
	return DeleteBuyerWholesaleOrderSheetResponseFromJSONTyped(json, false);
}
export function DeleteBuyerWholesaleOrderSheetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWholesaleOrderSheetResponse {
	if (json == null) return json;
	return {
		'data': DeleteBuyerWholesaleOrderSheetResponseDataFromJSON(json['data']),
	};
}
export function DeleteBuyerWholesaleOrderSheetResponseToJSON(value?: DeleteBuyerWholesaleOrderSheetResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteBuyerWholesaleOrderSheetResponseDataToJSON(value.data),
	};
}
