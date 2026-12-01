import { CreateWorldExperiencePlaceStudioPlaytestResponseData, CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSON, CreateWorldExperiencePlaceStudioPlaytestResponseDataToJSON } from './CreateWorldExperiencePlaceStudioPlaytestResponseData.ts';
export interface CreateWorldExperiencePlaceStudioPlaytestResponse {
	data: CreateWorldExperiencePlaceStudioPlaytestResponseData;
}
export function CreateWorldExperiencePlaceStudioPlaytestResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioPlaytestResponse {
	return CreateWorldExperiencePlaceStudioPlaytestResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioPlaytestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPlaytestResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceStudioPlaytestResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceStudioPlaytestResponseToJSON(value?: CreateWorldExperiencePlaceStudioPlaytestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceStudioPlaytestResponseDataToJSON(value.data),
	};
}
