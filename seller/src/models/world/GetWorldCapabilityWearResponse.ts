import { GetWorldCapabilityWearResponseData, GetWorldCapabilityWearResponseDataFromJSON, GetWorldCapabilityWearResponseDataToJSON } from './GetWorldCapabilityWearResponseData.ts';
export interface GetWorldCapabilityWearResponse {
	data: GetWorldCapabilityWearResponseData;
}
export function GetWorldCapabilityWearResponseFromJSON(json: any): GetWorldCapabilityWearResponse {
	return GetWorldCapabilityWearResponseFromJSONTyped(json, false);
}
export function GetWorldCapabilityWearResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityWearResponse {
	if (json == null) return json;
	return {
		'data': GetWorldCapabilityWearResponseDataFromJSON(json['data']),
	};
}
export function GetWorldCapabilityWearResponseToJSON(value?: GetWorldCapabilityWearResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldCapabilityWearResponseDataToJSON(value.data),
	};
}
