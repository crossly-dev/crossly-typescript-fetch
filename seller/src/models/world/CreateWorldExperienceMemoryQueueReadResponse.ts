import { CreateWorldExperienceMemoryQueueReadResponseData, CreateWorldExperienceMemoryQueueReadResponseDataFromJSON, CreateWorldExperienceMemoryQueueReadResponseDataToJSON } from './CreateWorldExperienceMemoryQueueReadResponseData.ts';
export interface CreateWorldExperienceMemoryQueueReadResponse {
	data: CreateWorldExperienceMemoryQueueReadResponseData;
}
export function CreateWorldExperienceMemoryQueueReadResponseFromJSON(json: any): CreateWorldExperienceMemoryQueueReadResponse {
	return CreateWorldExperienceMemoryQueueReadResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceMemoryQueueReadResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceMemoryQueueReadResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceMemoryQueueReadResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceMemoryQueueReadResponseToJSON(value?: CreateWorldExperienceMemoryQueueReadResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceMemoryQueueReadResponseDataToJSON(value.data),
	};
}
