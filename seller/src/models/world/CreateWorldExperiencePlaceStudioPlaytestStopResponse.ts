import { CreateWorldExperiencePlaceStudioPlaytestStopResponseData, CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSON, CreateWorldExperiencePlaceStudioPlaytestStopResponseDataToJSON } from './CreateWorldExperiencePlaceStudioPlaytestStopResponseData.ts';
export interface CreateWorldExperiencePlaceStudioPlaytestStopResponse {
	data: CreateWorldExperiencePlaceStudioPlaytestStopResponseData;
}
export function CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSON(json: any): CreateWorldExperiencePlaceStudioPlaytestStopResponse {
	return CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioPlaytestStopResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPlaytestStopResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlaceStudioPlaytestStopResponseToJSON(value?: CreateWorldExperiencePlaceStudioPlaytestStopResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlaceStudioPlaytestStopResponseDataToJSON(value.data),
	};
}
