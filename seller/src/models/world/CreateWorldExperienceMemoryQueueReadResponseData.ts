import { IdResponse, IdResponseFromJSON, IdResponseToJSON } from '../common/IdResponse.ts';
export interface CreateWorldExperienceMemoryQueueReadResponseData {
	readId?: string | null;
	invisibleUntil?: string | null;
	items: Array<IdResponse>;
}
export function CreateWorldExperienceMemoryQueueReadResponseDataFromJSON(json: any): CreateWorldExperienceMemoryQueueReadResponseData {
	return CreateWorldExperienceMemoryQueueReadResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceMemoryQueueReadResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceMemoryQueueReadResponseData {
	if (json == null) return json;
	return {
		'readId': json['readId'] ?? undefined,
		'invisibleUntil': json['invisibleUntil'] ?? undefined,
		'items': ((json['items'] as Array<any>).map(IdResponseFromJSON)),
	};
}
export function CreateWorldExperienceMemoryQueueReadResponseDataToJSON(value?: CreateWorldExperienceMemoryQueueReadResponseData | null): any {
	if (value == null) return value;
	return {
		'readId': value.readId,
		'invisibleUntil': value.invisibleUntil,
		'items': ((value.items as Array<any>).map(IdResponseToJSON)),
	};
}
