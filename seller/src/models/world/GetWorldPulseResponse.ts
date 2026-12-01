import { GetWorldPulseResponseData, GetWorldPulseResponseDataFromJSON, GetWorldPulseResponseDataToJSON } from './GetWorldPulseResponseData.ts';
export interface GetWorldPulseResponse {
	data: GetWorldPulseResponseData;
}
export function GetWorldPulseResponseFromJSON(json: any): GetWorldPulseResponse {
	return GetWorldPulseResponseFromJSONTyped(json, false);
}
export function GetWorldPulseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPulseResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPulseResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPulseResponseToJSON(value?: GetWorldPulseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPulseResponseDataToJSON(value.data),
	};
}
