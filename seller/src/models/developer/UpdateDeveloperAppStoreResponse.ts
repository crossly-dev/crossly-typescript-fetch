import { UpdateDeveloperAppStoreResponseData, UpdateDeveloperAppStoreResponseDataFromJSON, UpdateDeveloperAppStoreResponseDataToJSON } from './UpdateDeveloperAppStoreResponseData.ts';
export interface UpdateDeveloperAppStoreResponse {
	data: UpdateDeveloperAppStoreResponseData;
}
export function UpdateDeveloperAppStoreResponseFromJSON(json: any): UpdateDeveloperAppStoreResponse {
	return UpdateDeveloperAppStoreResponseFromJSONTyped(json, false);
}
export function UpdateDeveloperAppStoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDeveloperAppStoreResponse {
	if (json == null) return json;
	return {
		'data': UpdateDeveloperAppStoreResponseDataFromJSON(json['data']),
	};
}
export function UpdateDeveloperAppStoreResponseToJSON(value?: UpdateDeveloperAppStoreResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateDeveloperAppStoreResponseDataToJSON(value.data),
	};
}
