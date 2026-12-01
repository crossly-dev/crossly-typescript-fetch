import { GetCbxSubjectBalanceResponseData, GetCbxSubjectBalanceResponseDataFromJSON, GetCbxSubjectBalanceResponseDataToJSON } from './GetCbxSubjectBalanceResponseData.ts';
export interface GetCbxSubjectBalanceResponse {
	data: GetCbxSubjectBalanceResponseData;
}
export function GetCbxSubjectBalanceResponseFromJSON(json: any): GetCbxSubjectBalanceResponse {
	return GetCbxSubjectBalanceResponseFromJSONTyped(json, false);
}
export function GetCbxSubjectBalanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectBalanceResponse {
	if (json == null) return json;
	return {
		'data': GetCbxSubjectBalanceResponseDataFromJSON(json['data']),
	};
}
export function GetCbxSubjectBalanceResponseToJSON(value?: GetCbxSubjectBalanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxSubjectBalanceResponseDataToJSON(value.data),
	};
}
