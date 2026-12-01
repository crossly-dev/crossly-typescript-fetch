import { GetWholesaleCategoryResponseData, GetWholesaleCategoryResponseDataFromJSON, GetWholesaleCategoryResponseDataToJSON } from './GetWholesaleCategoryResponseData.ts';
export interface GetWholesaleCategoryResponse {
	data: GetWholesaleCategoryResponseData;
}
export function GetWholesaleCategoryResponseFromJSON(json: any): GetWholesaleCategoryResponse {
	return GetWholesaleCategoryResponseFromJSONTyped(json, false);
}
export function GetWholesaleCategoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCategoryResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleCategoryResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleCategoryResponseToJSON(value?: GetWholesaleCategoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleCategoryResponseDataToJSON(value.data),
	};
}
