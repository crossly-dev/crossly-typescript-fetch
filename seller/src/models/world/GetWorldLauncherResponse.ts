import { GetWorldLauncherResponseData, GetWorldLauncherResponseDataFromJSON, GetWorldLauncherResponseDataToJSON } from './GetWorldLauncherResponseData.ts';
export interface GetWorldLauncherResponse {
	data: GetWorldLauncherResponseData;
}
export function GetWorldLauncherResponseFromJSON(json: any): GetWorldLauncherResponse {
	return GetWorldLauncherResponseFromJSONTyped(json, false);
}
export function GetWorldLauncherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldLauncherResponse {
	if (json == null) return json;
	return {
		'data': GetWorldLauncherResponseDataFromJSON(json['data']),
	};
}
export function GetWorldLauncherResponseToJSON(value?: GetWorldLauncherResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldLauncherResponseDataToJSON(value.data),
	};
}
