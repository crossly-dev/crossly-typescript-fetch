import { GetRestockOrderResponseData, GetRestockOrderResponseDataFromJSON, GetRestockOrderResponseDataToJSON } from './GetRestockOrderResponseData.ts';
export interface GetRestockOrderResponse {
	data: GetRestockOrderResponseData;
}
export function GetRestockOrderResponseFromJSON(json: any): GetRestockOrderResponse {
	return GetRestockOrderResponseFromJSONTyped(json, false);
}
export function GetRestockOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRestockOrderResponse {
	if (json == null) return json;
	return {
		'data': GetRestockOrderResponseDataFromJSON(json['data']),
	};
}
export function GetRestockOrderResponseToJSON(value?: GetRestockOrderResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetRestockOrderResponseDataToJSON(value.data),
	};
}
