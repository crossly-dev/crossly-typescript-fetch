import { CreateWorldExperienceHttpDomainResponseData, CreateWorldExperienceHttpDomainResponseDataFromJSON, CreateWorldExperienceHttpDomainResponseDataToJSON } from './CreateWorldExperienceHttpDomainResponseData.ts';
export interface CreateWorldExperienceHttpDomainResponse {
	data: CreateWorldExperienceHttpDomainResponseData;
}
export function CreateWorldExperienceHttpDomainResponseFromJSON(json: any): CreateWorldExperienceHttpDomainResponse {
	return CreateWorldExperienceHttpDomainResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceHttpDomainResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceHttpDomainResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceHttpDomainResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceHttpDomainResponseToJSON(value?: CreateWorldExperienceHttpDomainResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceHttpDomainResponseDataToJSON(value.data),
	};
}
