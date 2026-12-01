import { GetHubCapabilityResponseData, GetHubCapabilityResponseDataFromJSON, GetHubCapabilityResponseDataToJSON } from './GetHubCapabilityResponseData.ts';
export interface GetHubCapabilityResponse {
	data: GetHubCapabilityResponseData;
}
export function GetHubCapabilityResponseFromJSON(json: any): GetHubCapabilityResponse {
	return GetHubCapabilityResponseFromJSONTyped(json, false);
}
export function GetHubCapabilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponse {
	if (json == null) return json;
	return {
		'data': GetHubCapabilityResponseDataFromJSON(json['data']),
	};
}
export function GetHubCapabilityResponseToJSON(value?: GetHubCapabilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetHubCapabilityResponseDataToJSON(value.data),
	};
}
