import { GetBookTaxProfileResponseData, GetBookTaxProfileResponseDataFromJSON, GetBookTaxProfileResponseDataToJSON } from './GetBookTaxProfileResponseData.ts';
export interface GetBookTaxProfileResponse {
	data: GetBookTaxProfileResponseData;
}
export function GetBookTaxProfileResponseFromJSON(json: any): GetBookTaxProfileResponse {
	return GetBookTaxProfileResponseFromJSONTyped(json, false);
}
export function GetBookTaxProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookTaxProfileResponse {
	if (json == null) return json;
	return {
		'data': GetBookTaxProfileResponseDataFromJSON(json['data']),
	};
}
export function GetBookTaxProfileResponseToJSON(value?: GetBookTaxProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBookTaxProfileResponseDataToJSON(value.data),
	};
}
