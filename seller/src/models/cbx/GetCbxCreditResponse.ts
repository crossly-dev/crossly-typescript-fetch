import { GetCbxCreditResponseData, GetCbxCreditResponseDataFromJSON, GetCbxCreditResponseDataToJSON } from './GetCbxCreditResponseData.ts';
export interface GetCbxCreditResponse {
	data: GetCbxCreditResponseData;
}
export function GetCbxCreditResponseFromJSON(json: any): GetCbxCreditResponse {
	return GetCbxCreditResponseFromJSONTyped(json, false);
}
export function GetCbxCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxCreditResponse {
	if (json == null) return json;
	return {
		'data': GetCbxCreditResponseDataFromJSON(json['data']),
	};
}
export function GetCbxCreditResponseToJSON(value?: GetCbxCreditResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxCreditResponseDataToJSON(value.data),
	};
}
