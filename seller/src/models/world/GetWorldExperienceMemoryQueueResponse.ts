import { GetWorldExperienceMemoryQueueResponseData, GetWorldExperienceMemoryQueueResponseDataFromJSON, GetWorldExperienceMemoryQueueResponseDataToJSON } from './GetWorldExperienceMemoryQueueResponseData.ts';
export interface GetWorldExperienceMemoryQueueResponse {
	data: GetWorldExperienceMemoryQueueResponseData;
}
export function GetWorldExperienceMemoryQueueResponseFromJSON(json: any): GetWorldExperienceMemoryQueueResponse {
	return GetWorldExperienceMemoryQueueResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceMemoryQueueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMemoryQueueResponse {
	if (json == null) return json;
	return {
		'data': GetWorldExperienceMemoryQueueResponseDataFromJSON(json['data']),
	};
}
export function GetWorldExperienceMemoryQueueResponseToJSON(value?: GetWorldExperienceMemoryQueueResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldExperienceMemoryQueueResponseDataToJSON(value.data),
	};
}
