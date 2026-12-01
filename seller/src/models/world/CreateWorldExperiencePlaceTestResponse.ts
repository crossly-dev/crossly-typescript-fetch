import { CreateWorldExperiencePlaceTestResponseData, CreateWorldExperiencePlaceTestResponseDataFromJSON, CreateWorldExperiencePlaceTestResponseDataToJSON } from './CreateWorldExperiencePlaceTestResponseData.ts';
export interface CreateWorldExperiencePlaceTestResponse {
	data: CreateWorldExperiencePlaceTestResponseData;
}
export function CreateWorldExperiencePlaceTestResponseFromJSON(json: any): CreateWorldExperiencePlaceTestResponse {
	return CreateWorldExperiencePlaceTestResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceTestResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceTestResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceTestResponseToJSON(value?: CreateWorldExperiencePlaceTestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceTestResponseDataToJSON(value.data),
	};
}
