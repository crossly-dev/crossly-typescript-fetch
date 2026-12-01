import { GetStoreCreditAccountResponseData, GetStoreCreditAccountResponseDataFromJSON, GetStoreCreditAccountResponseDataToJSON } from './GetStoreCreditAccountResponseData.ts';
export interface GetStoreCreditAccountResponse {
	data: GetStoreCreditAccountResponseData;
}
export function GetStoreCreditAccountResponseFromJSON(json: any): GetStoreCreditAccountResponse {
	return GetStoreCreditAccountResponseFromJSONTyped(json, false);
}
export function GetStoreCreditAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditAccountResponse {
	if (json == null) return json;
	return {
		'data': GetStoreCreditAccountResponseDataFromJSON(json['data']),
	};
}
export function GetStoreCreditAccountResponseToJSON(value?: GetStoreCreditAccountResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStoreCreditAccountResponseDataToJSON(value.data),
	};
}
