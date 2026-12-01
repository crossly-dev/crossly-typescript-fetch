import { CreateWorldExperienceAnalyticQueryResponseData, CreateWorldExperienceAnalyticQueryResponseDataFromJSON, CreateWorldExperienceAnalyticQueryResponseDataToJSON } from './CreateWorldExperienceAnalyticQueryResponseData.ts';
export interface CreateWorldExperienceAnalyticQueryResponse {
	data: CreateWorldExperienceAnalyticQueryResponseData;
}
export function CreateWorldExperienceAnalyticQueryResponseFromJSON(json: any): CreateWorldExperienceAnalyticQueryResponse {
	return CreateWorldExperienceAnalyticQueryResponseFromJSONTyped(json, false);
}
export function CreateWorldExperienceAnalyticQueryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperienceAnalyticQueryResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperienceAnalyticQueryResponseToJSON(value?: CreateWorldExperienceAnalyticQueryResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperienceAnalyticQueryResponseDataToJSON(value.data),
	};
}
