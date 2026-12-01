import { CreateDeveloperAppClientVersionResponseData, CreateDeveloperAppClientVersionResponseDataFromJSON, CreateDeveloperAppClientVersionResponseDataToJSON } from './CreateDeveloperAppClientVersionResponseData.ts';
export interface CreateDeveloperAppClientVersionResponse {
	data: CreateDeveloperAppClientVersionResponseData;
}
export function CreateDeveloperAppClientVersionResponseFromJSON(json: any): CreateDeveloperAppClientVersionResponse {
	return CreateDeveloperAppClientVersionResponseFromJSONTyped(json, false);
}
export function CreateDeveloperAppClientVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppClientVersionResponse {
	if (json == null) return json;
	return {
		'data': CreateDeveloperAppClientVersionResponseDataFromJSON(json['data']),
	};
}
export function CreateDeveloperAppClientVersionResponseToJSON(value?: CreateDeveloperAppClientVersionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDeveloperAppClientVersionResponseDataToJSON(value.data),
	};
}
