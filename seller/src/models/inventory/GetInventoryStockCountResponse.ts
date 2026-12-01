import { GetInventoryStockCountResponseData, GetInventoryStockCountResponseDataFromJSON, GetInventoryStockCountResponseDataToJSON } from './GetInventoryStockCountResponseData.ts';
export interface GetInventoryStockCountResponse {
	data: GetInventoryStockCountResponseData;
}
export function GetInventoryStockCountResponseFromJSON(json: any): GetInventoryStockCountResponse {
	return GetInventoryStockCountResponseFromJSONTyped(json, false);
}
export function GetInventoryStockCountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountResponse {
	if (json == null) return json;
	return {
		'data': GetInventoryStockCountResponseDataFromJSON(json['data']),
	};
}
export function GetInventoryStockCountResponseToJSON(value?: GetInventoryStockCountResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetInventoryStockCountResponseDataToJSON(value.data),
	};
}
