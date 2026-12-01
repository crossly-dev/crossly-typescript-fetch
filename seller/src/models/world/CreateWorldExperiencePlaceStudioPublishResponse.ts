import { CreateWorldExperiencePlaceStudioPublishResponseData, CreateWorldExperiencePlaceStudioPublishResponseDataFromJSON, CreateWorldExperiencePlaceStudioPublishResponseDataToJSON } from './CreateWorldExperiencePlaceStudioPublishResponseData.ts';
export interface CreateWorldExperiencePlaceStudioPublishResponse {
	data: CreateWorldExperiencePlaceStudioPublishResponseData;
}
export function CreateWorldExperiencePlaceStudioPublishResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioPublishResponse {
	return CreateWorldExperiencePlaceStudioPublishResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPublishResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceStudioPublishResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceStudioPublishResponseToJSON(value?: CreateWorldExperiencePlaceStudioPublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceStudioPublishResponseDataToJSON(value.data),
	};
}
