import { CreateDeveloperAppResponseData, CreateDeveloperAppResponseDataFromJSON, CreateDeveloperAppResponseDataToJSON } from './CreateDeveloperAppResponseData.ts';
export interface CreateDeveloperAppResponse {
	data: CreateDeveloperAppResponseData;
}
export function CreateDeveloperAppResponseFromJSON(json: any): CreateDeveloperAppResponse {
	return CreateDeveloperAppResponseFromJSONTyped(json, false);
}
export function CreateDeveloperAppResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppResponse {
	if (json == null) return json;
	return {
		'data': CreateDeveloperAppResponseDataFromJSON(json['data']),
	};
}
export function CreateDeveloperAppResponseToJSON(value?: CreateDeveloperAppResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDeveloperAppResponseDataToJSON(value.data),
	};
}
