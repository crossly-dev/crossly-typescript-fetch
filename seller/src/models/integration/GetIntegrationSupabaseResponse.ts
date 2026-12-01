import { GetIntegrationSupabaseResponseData, GetIntegrationSupabaseResponseDataFromJSON, GetIntegrationSupabaseResponseDataToJSON } from './GetIntegrationSupabaseResponseData.ts';
export interface GetIntegrationSupabaseResponse {
	data: GetIntegrationSupabaseResponseData;
}
export function GetIntegrationSupabaseResponseFromJSON(json: any): GetIntegrationSupabaseResponse {
	return GetIntegrationSupabaseResponseFromJSONTyped(json, false);
}
export function GetIntegrationSupabaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationSupabaseResponse {
	if (json == null) return json;
	return {
		'data': GetIntegrationSupabaseResponseDataFromJSON(json['data']),
	};
}
export function GetIntegrationSupabaseResponseToJSON(value?: GetIntegrationSupabaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetIntegrationSupabaseResponseDataToJSON(value.data),
	};
}
