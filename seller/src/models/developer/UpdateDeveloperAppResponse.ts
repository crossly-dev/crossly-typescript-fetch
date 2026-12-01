import { UpdateDeveloperAppResponseData, UpdateDeveloperAppResponseDataFromJSON, UpdateDeveloperAppResponseDataToJSON } from './UpdateDeveloperAppResponseData.ts';
export interface UpdateDeveloperAppResponse {
	data: UpdateDeveloperAppResponseData;
}
export function UpdateDeveloperAppResponseFromJSON(json: any): UpdateDeveloperAppResponse {
	return UpdateDeveloperAppResponseFromJSONTyped(json, false);
}
export function UpdateDeveloperAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppResponse {
	if (json == null) return json;
	return {
		'data': UpdateDeveloperAppResponseDataFromJSON(json['data']),
	};
}
export function UpdateDeveloperAppResponseToJSON(value?: UpdateDeveloperAppResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateDeveloperAppResponseDataToJSON(value.data),
	};
}
