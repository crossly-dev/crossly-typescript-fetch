import { GetWorldPurchaseResponseData, GetWorldPurchaseResponseDataFromJSON, GetWorldPurchaseResponseDataToJSON } from './GetWorldPurchaseResponseData.ts';
export interface GetWorldPurchaseResponse {
	data: GetWorldPurchaseResponseData;
}
export function GetWorldPurchaseResponseFromJSON(json: any): GetWorldPurchaseResponse {
	return GetWorldPurchaseResponseFromJSONTyped(json, false);
}
export function GetWorldPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPurchaseResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPurchaseResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPurchaseResponseToJSON(value?: GetWorldPurchaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPurchaseResponseDataToJSON(value.data),
	};
}
