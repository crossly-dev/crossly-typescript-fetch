import { GetTcgCreatorGameResponseData, GetTcgCreatorGameResponseDataFromJSON, GetTcgCreatorGameResponseDataToJSON } from './GetTcgCreatorGameResponseData.ts';
export interface GetTcgCreatorGameResponse {
	data: GetTcgCreatorGameResponseData;
}
export function GetTcgCreatorGameResponseFromJSON(json: any): GetTcgCreatorGameResponse {
	return GetTcgCreatorGameResponseFromJSONTyped(json, false);
}
export function GetTcgCreatorGameResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameResponse {
	if (json == null) return json;
	return {
		'data': GetTcgCreatorGameResponseDataFromJSON(json['data']),
	};
}
export function GetTcgCreatorGameResponseToJSON(value?: GetTcgCreatorGameResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgCreatorGameResponseDataToJSON(value.data),
	};
}
