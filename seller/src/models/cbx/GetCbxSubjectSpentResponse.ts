import { GetCbxSubjectSpentResponseData, GetCbxSubjectSpentResponseDataFromJSON, GetCbxSubjectSpentResponseDataToJSON } from './GetCbxSubjectSpentResponseData.ts';
export interface GetCbxSubjectSpentResponse {
	data: GetCbxSubjectSpentResponseData;
}
export function GetCbxSubjectSpentResponseFromJSON(json: any): GetCbxSubjectSpentResponse {
	return GetCbxSubjectSpentResponseFromJSONTyped(json, false);
}
export function GetCbxSubjectSpentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectSpentResponse {
	if (json == null) return json;
	return {
		'data': GetCbxSubjectSpentResponseDataFromJSON(json['data']),
	};
}
export function GetCbxSubjectSpentResponseToJSON(value?: GetCbxSubjectSpentResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxSubjectSpentResponseDataToJSON(value.data),
	};
}
