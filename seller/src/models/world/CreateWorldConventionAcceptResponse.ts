import { CreateWorldConventionAcceptResponseData, CreateWorldConventionAcceptResponseDataFromJSON, CreateWorldConventionAcceptResponseDataToJSON } from './CreateWorldConventionAcceptResponseData.ts';
export interface CreateWorldConventionAcceptResponse {
	data: CreateWorldConventionAcceptResponseData;
}
export function CreateWorldConventionAcceptResponseFromJSON(json: any): CreateWorldConventionAcceptResponse {
	return CreateWorldConventionAcceptResponseFromJSONTyped(json, false);
}
export function CreateWorldConventionAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionAcceptResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldConventionAcceptResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldConventionAcceptResponseToJSON(value?: CreateWorldConventionAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldConventionAcceptResponseDataToJSON(value.data),
	};
}
