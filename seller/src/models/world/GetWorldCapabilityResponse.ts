import { GetWorldCapabilityResponseData, GetWorldCapabilityResponseDataFromJSON, GetWorldCapabilityResponseDataToJSON } from './GetWorldCapabilityResponseData.ts';
export interface GetWorldCapabilityResponse {
	data: GetWorldCapabilityResponseData;
}
export function GetWorldCapabilityResponseFromJSON(json: any): GetWorldCapabilityResponse {
	return GetWorldCapabilityResponseFromJSONTyped(json, false);
}
export function GetWorldCapabilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityResponse {
	if (json == null) return json;
	return {
		'data': GetWorldCapabilityResponseDataFromJSON(json['data']),
	};
}
export function GetWorldCapabilityResponseToJSON(value?: GetWorldCapabilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldCapabilityResponseDataToJSON(value.data),
	};
}
