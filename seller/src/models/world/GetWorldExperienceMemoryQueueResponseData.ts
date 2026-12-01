import { IdResponse, IdResponseFromJSON, IdResponseToJSON } from '../common/IdResponse.ts';
export interface GetWorldExperienceMemoryQueueResponseData {
	ready: number;
	inFlight: number;
	head: Array<IdResponse>;
}
export function GetWorldExperienceMemoryQueueResponseDataFromJSON(json: any): GetWorldExperienceMemoryQueueResponseData {
	return GetWorldExperienceMemoryQueueResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceMemoryQueueResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceMemoryQueueResponseData {
	if (json == null) return json;
	return {
		'ready': json['ready'],
		'inFlight': json['inFlight'],
		'head': ((json['head'] as Array<any>).map(IdResponseFromJSON)),
	};
}
export function GetWorldExperienceMemoryQueueResponseDataToJSON(value?: GetWorldExperienceMemoryQueueResponseData | null): any {
	if (value == null) return value;
	return {
		'ready': value.ready,
		'inFlight': value.inFlight,
		'head': ((value.head as Array<any>).map(IdResponseToJSON)),
	};
}
