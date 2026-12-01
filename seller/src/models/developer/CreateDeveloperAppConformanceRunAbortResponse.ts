import { CreateDeveloperAppConformanceRunAbortResponseData, CreateDeveloperAppConformanceRunAbortResponseDataFromJSON, CreateDeveloperAppConformanceRunAbortResponseDataToJSON } from './CreateDeveloperAppConformanceRunAbortResponseData.ts';
export interface CreateDeveloperAppConformanceRunAbortResponse {
	data: CreateDeveloperAppConformanceRunAbortResponseData;
}
export function CreateDeveloperAppConformanceRunAbortResponseFromJSON(json: any): CreateDeveloperAppConformanceRunAbortResponse {
	return CreateDeveloperAppConformanceRunAbortResponseFromJSONTyped(json, false);
}
export function CreateDeveloperAppConformanceRunAbortResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppConformanceRunAbortResponse {
	if (json == null) return json;
	return {
		'data': CreateDeveloperAppConformanceRunAbortResponseDataFromJSON(json['data']),
	};
}
export function CreateDeveloperAppConformanceRunAbortResponseToJSON(value?: CreateDeveloperAppConformanceRunAbortResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDeveloperAppConformanceRunAbortResponseDataToJSON(value.data),
	};
}
