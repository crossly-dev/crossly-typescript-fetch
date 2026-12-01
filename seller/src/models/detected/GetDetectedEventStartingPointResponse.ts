import { GetDetectedEventStartingPointResponseData, GetDetectedEventStartingPointResponseDataFromJSON, GetDetectedEventStartingPointResponseDataToJSON } from './GetDetectedEventStartingPointResponseData.ts';
export interface GetDetectedEventStartingPointResponse {
	data: GetDetectedEventStartingPointResponseData;
}
export function GetDetectedEventStartingPointResponseFromJSON(json: any): GetDetectedEventStartingPointResponse {
	return GetDetectedEventStartingPointResponseFromJSONTyped(json, false);
}
export function GetDetectedEventStartingPointResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventStartingPointResponse {
	if (json == null) return json;
	return {
		'data': GetDetectedEventStartingPointResponseDataFromJSON(json['data']),
	};
}
export function GetDetectedEventStartingPointResponseToJSON(value?: GetDetectedEventStartingPointResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDetectedEventStartingPointResponseDataToJSON(value.data),
	};
}
