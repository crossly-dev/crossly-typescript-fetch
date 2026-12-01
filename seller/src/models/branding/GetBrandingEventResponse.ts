import { GetBrandingEventResponseData, GetBrandingEventResponseDataFromJSON, GetBrandingEventResponseDataToJSON } from './GetBrandingEventResponseData.ts';
export interface GetBrandingEventResponse {
	data: GetBrandingEventResponseData;
}
export function GetBrandingEventResponseFromJSON(json: any): GetBrandingEventResponse {
	return GetBrandingEventResponseFromJSONTyped(json, false);
}
export function GetBrandingEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingEventResponse {
	if (json == null) return json;
	return {
		'data': GetBrandingEventResponseDataFromJSON(json['data']),
	};
}
export function GetBrandingEventResponseToJSON(value?: GetBrandingEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBrandingEventResponseDataToJSON(value.data),
	};
}
