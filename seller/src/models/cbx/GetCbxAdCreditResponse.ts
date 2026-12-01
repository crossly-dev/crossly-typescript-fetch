import { GetCbxAdCreditResponseData, GetCbxAdCreditResponseDataFromJSON, GetCbxAdCreditResponseDataToJSON } from './GetCbxAdCreditResponseData.ts';
export interface GetCbxAdCreditResponse {
	data: GetCbxAdCreditResponseData;
}
export function GetCbxAdCreditResponseFromJSON(json: any): GetCbxAdCreditResponse {
	return GetCbxAdCreditResponseFromJSONTyped(json, false);
}
export function GetCbxAdCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxAdCreditResponse {
	if (json == null) return json;
	return {
		'data': GetCbxAdCreditResponseDataFromJSON(json['data']),
	};
}
export function GetCbxAdCreditResponseToJSON(value?: GetCbxAdCreditResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxAdCreditResponseDataToJSON(value.data),
	};
}
