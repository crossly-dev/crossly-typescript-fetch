import { CreateCrmIntegrationTestResponseData, CreateCrmIntegrationTestResponseDataFromJSON, CreateCrmIntegrationTestResponseDataToJSON } from './CreateCrmIntegrationTestResponseData.ts';
export interface CreateCrmIntegrationTestResponse {
	data: CreateCrmIntegrationTestResponseData;
}
export function CreateCrmIntegrationTestResponseFromJSON(json: any): CreateCrmIntegrationTestResponse {
	return CreateCrmIntegrationTestResponseFromJSONTyped(json, false);
}
export function CreateCrmIntegrationTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCrmIntegrationTestResponse {
	if (json == null) return json;
	return {
		'data': CreateCrmIntegrationTestResponseDataFromJSON(json['data']),
	};
}
export function CreateCrmIntegrationTestResponseToJSON(value?: CreateCrmIntegrationTestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCrmIntegrationTestResponseDataToJSON(value.data),
	};
}
