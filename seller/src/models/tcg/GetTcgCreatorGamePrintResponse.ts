import { GetTcgCreatorGamePrintResponseData, GetTcgCreatorGamePrintResponseDataFromJSON, GetTcgCreatorGamePrintResponseDataToJSON } from './GetTcgCreatorGamePrintResponseData.ts';
export interface GetTcgCreatorGamePrintResponse {
	data: GetTcgCreatorGamePrintResponseData;
}
export function GetTcgCreatorGamePrintResponseFromJSON(json: any): GetTcgCreatorGamePrintResponse {
	return GetTcgCreatorGamePrintResponseFromJSONTyped(json, false);
}
export function GetTcgCreatorGamePrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGamePrintResponse {
	if (json == null) return json;
	return {
		'data': GetTcgCreatorGamePrintResponseDataFromJSON(json['data']),
	};
}
export function GetTcgCreatorGamePrintResponseToJSON(value?: GetTcgCreatorGamePrintResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgCreatorGamePrintResponseDataToJSON(value.data),
	};
}
