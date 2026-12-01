import { GetCbxSubjectBalanceBySubjectIdResponseData, GetCbxSubjectBalanceBySubjectIdResponseDataFromJSON, GetCbxSubjectBalanceBySubjectIdResponseDataToJSON } from './GetCbxSubjectBalanceBySubjectIdResponseData.ts';
export interface GetCbxSubjectBalanceBySubjectIdResponse {
	data: GetCbxSubjectBalanceBySubjectIdResponseData;
}
export function GetCbxSubjectBalanceBySubjectIdResponseFromJSON(json: any): GetCbxSubjectBalanceBySubjectIdResponse {
	return GetCbxSubjectBalanceBySubjectIdResponseFromJSONTyped(json, false);
}
export function GetCbxSubjectBalanceBySubjectIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectBalanceBySubjectIdResponse {
	if (json == null) return json;
	return {
		'data': GetCbxSubjectBalanceBySubjectIdResponseDataFromJSON(json['data']),
	};
}
export function GetCbxSubjectBalanceBySubjectIdResponseToJSON(value?: GetCbxSubjectBalanceBySubjectIdResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxSubjectBalanceBySubjectIdResponseDataToJSON(value.data),
	};
}
