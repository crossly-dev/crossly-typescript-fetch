export interface DeleteBuyerWholesaleOrderSheetResponseData {
	deleted: boolean;
}
export function DeleteBuyerWholesaleOrderSheetResponseDataFromJSON(json: any): DeleteBuyerWholesaleOrderSheetResponseData {
	return DeleteBuyerWholesaleOrderSheetResponseDataFromJSONTyped(json, false);
}
export function DeleteBuyerWholesaleOrderSheetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerWholesaleOrderSheetResponseData {
	if (json == null) return json;
	return {
		'deleted': json['deleted'],
	};
}
export function DeleteBuyerWholesaleOrderSheetResponseDataToJSON(value?: DeleteBuyerWholesaleOrderSheetResponseData | null): any {
	if (value == null) return value;
	return {
		'deleted': value.deleted,
	};
}
