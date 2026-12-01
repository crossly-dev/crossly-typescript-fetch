import { GetTcgCreatorGameShelfResponseData, GetTcgCreatorGameShelfResponseDataFromJSON, GetTcgCreatorGameShelfResponseDataToJSON } from './GetTcgCreatorGameShelfResponseData.ts';
export interface GetTcgCreatorGameShelfResponse {
	data: GetTcgCreatorGameShelfResponseData;
}
export function GetTcgCreatorGameShelfResponseFromJSON(json: any): GetTcgCreatorGameShelfResponse {
	return GetTcgCreatorGameShelfResponseFromJSONTyped(json, false);
}
export function GetTcgCreatorGameShelfResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameShelfResponse {
	if (json == null) return json;
	return {
		'data': GetTcgCreatorGameShelfResponseDataFromJSON(json['data']),
	};
}
export function GetTcgCreatorGameShelfResponseToJSON(value?: GetTcgCreatorGameShelfResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgCreatorGameShelfResponseDataToJSON(value.data),
	};
}
