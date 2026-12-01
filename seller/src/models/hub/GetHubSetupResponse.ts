import { GetHubSetupResponseData, GetHubSetupResponseDataFromJSON, GetHubSetupResponseDataToJSON } from './GetHubSetupResponseData.ts';
export interface GetHubSetupResponse {
	data: GetHubSetupResponseData;
}
export function GetHubSetupResponseFromJSON(json: any): GetHubSetupResponse {
	return GetHubSetupResponseFromJSONTyped(json, false);
}
export function GetHubSetupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubSetupResponse {
	if (json == null) return json;
	return {
		'data': GetHubSetupResponseDataFromJSON(json['data']),
	};
}
export function GetHubSetupResponseToJSON(value?: GetHubSetupResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetHubSetupResponseDataToJSON(value.data),
	};
}
