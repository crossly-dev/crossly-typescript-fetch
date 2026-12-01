import { LiveDestinationResponseData, LiveDestinationResponseDataFromJSON, LiveDestinationResponseDataToJSON } from './LiveDestinationResponseData.ts';
export interface LiveDestinationResponse {
	data: LiveDestinationResponseData;
}
export function LiveDestinationResponseFromJSON(json: any): LiveDestinationResponse {
	return LiveDestinationResponseFromJSONTyped(json, false);
}
export function LiveDestinationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): LiveDestinationResponse {
	if (json == null) return json;
	return {
		'data': LiveDestinationResponseDataFromJSON(json['data']),
	};
}
export function LiveDestinationResponseToJSON(value?: LiveDestinationResponse | null): any {
	if (value == null) return value;
	return {
		'data': LiveDestinationResponseDataToJSON(value.data),
	};
}
