import { GetInventoryStockCountVarianceResponseData, GetInventoryStockCountVarianceResponseDataFromJSON, GetInventoryStockCountVarianceResponseDataToJSON } from './GetInventoryStockCountVarianceResponseData.ts';
export interface GetInventoryStockCountVarianceResponse {
	data: GetInventoryStockCountVarianceResponseData;
}
export function GetInventoryStockCountVarianceResponseFromJSON(json: any): GetInventoryStockCountVarianceResponse {
	return GetInventoryStockCountVarianceResponseFromJSONTyped(json, false);
}
export function GetInventoryStockCountVarianceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryStockCountVarianceResponse {
	if (json == null) return json;
	return {
		'data': GetInventoryStockCountVarianceResponseDataFromJSON(json['data']),
	};
}
export function GetInventoryStockCountVarianceResponseToJSON(value?: GetInventoryStockCountVarianceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetInventoryStockCountVarianceResponseDataToJSON(value.data),
	};
}
