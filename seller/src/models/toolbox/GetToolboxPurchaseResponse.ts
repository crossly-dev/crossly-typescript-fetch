import { GetToolboxPurchaseResponseData, GetToolboxPurchaseResponseDataFromJSON, GetToolboxPurchaseResponseDataToJSON } from './GetToolboxPurchaseResponseData.ts';
export interface GetToolboxPurchaseResponse {
	data: GetToolboxPurchaseResponseData;
}
export function GetToolboxPurchaseResponseFromJSON(json: any): GetToolboxPurchaseResponse {
	return GetToolboxPurchaseResponseFromJSONTyped(json, false);
}
export function GetToolboxPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxPurchaseResponse {
	if (json == null) return json;
	return {
		'data': GetToolboxPurchaseResponseDataFromJSON(json['data']),
	};
}
export function GetToolboxPurchaseResponseToJSON(value?: GetToolboxPurchaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetToolboxPurchaseResponseDataToJSON(value.data),
	};
}
