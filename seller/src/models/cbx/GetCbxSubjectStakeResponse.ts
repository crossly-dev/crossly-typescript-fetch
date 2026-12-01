import { GetCbxSubjectStakeResponseData, GetCbxSubjectStakeResponseDataFromJSON, GetCbxSubjectStakeResponseDataToJSON } from './GetCbxSubjectStakeResponseData.ts';
export interface GetCbxSubjectStakeResponse {
	data: GetCbxSubjectStakeResponseData;
}
export function GetCbxSubjectStakeResponseFromJSON(json: any): GetCbxSubjectStakeResponse {
	return GetCbxSubjectStakeResponseFromJSONTyped(json, false);
}
export function GetCbxSubjectStakeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectStakeResponse {
	if (json == null) return json;
	return {
		'data': GetCbxSubjectStakeResponseDataFromJSON(json['data']),
	};
}
export function GetCbxSubjectStakeResponseToJSON(value?: GetCbxSubjectStakeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCbxSubjectStakeResponseDataToJSON(value.data),
	};
}
