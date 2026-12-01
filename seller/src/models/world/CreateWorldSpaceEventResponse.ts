import { CreateWorldSpaceEventResponseData, CreateWorldSpaceEventResponseDataFromJSON, CreateWorldSpaceEventResponseDataToJSON } from './CreateWorldSpaceEventResponseData.ts';
export interface CreateWorldSpaceEventResponse {
	data: CreateWorldSpaceEventResponseData;
}
export function CreateWorldSpaceEventResponseFromJSON(json: any): CreateWorldSpaceEventResponse {
	return CreateWorldSpaceEventResponseFromJSONTyped(json, false);
}
export function CreateWorldSpaceEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldSpaceEventResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldSpaceEventResponseToJSON(value?: CreateWorldSpaceEventResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldSpaceEventResponseDataToJSON(value.data),
	};
}
