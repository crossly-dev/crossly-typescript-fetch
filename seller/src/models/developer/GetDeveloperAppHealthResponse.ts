import { GetDeveloperAppHealthResponseData, GetDeveloperAppHealthResponseDataFromJSON, GetDeveloperAppHealthResponseDataToJSON } from './GetDeveloperAppHealthResponseData.ts';
export interface GetDeveloperAppHealthResponse {
	data: GetDeveloperAppHealthResponseData;
}
export function GetDeveloperAppHealthResponseFromJSON(json: any): GetDeveloperAppHealthResponse {
	return GetDeveloperAppHealthResponseFromJSONTyped(json, false);
}
export function GetDeveloperAppHealthResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponse {
	if (json == null) return json;
	return {
		'data': GetDeveloperAppHealthResponseDataFromJSON(json['data']),
	};
}
export function GetDeveloperAppHealthResponseToJSON(value?: GetDeveloperAppHealthResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetDeveloperAppHealthResponseDataToJSON(value.data),
	};
}
