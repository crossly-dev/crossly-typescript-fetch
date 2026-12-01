import { CreateWorldExperienceRewardDefinitionResponseData, CreateWorldExperienceRewardDefinitionResponseDataFromJSON, CreateWorldExperienceRewardDefinitionResponseDataToJSON } from './CreateWorldExperienceRewardDefinitionResponseData.ts';
export interface CreateWorldExperienceRewardDefinitionResponse {
	data: CreateWorldExperienceRewardDefinitionResponseData;
}
export function CreateWorldExperienceRewardDefinitionResponseFromJSON(json: any): CreateWorldExperienceRewardDefinitionResponse {
	return CreateWorldExperienceRewardDefinitionResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceRewardDefinitionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDefinitionResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceRewardDefinitionResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceRewardDefinitionResponseToJSON(value?: CreateWorldExperienceRewardDefinitionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceRewardDefinitionResponseDataToJSON(value.data),
	};
}
