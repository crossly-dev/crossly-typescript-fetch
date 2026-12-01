import { CreateWorldGameRatingResponseData, CreateWorldGameRatingResponseDataFromJSON, CreateWorldGameRatingResponseDataToJSON } from './CreateWorldGameRatingResponseData.ts';
export interface CreateWorldGameRatingResponse {
	data: CreateWorldGameRatingResponseData;
}
export function CreateWorldGameRatingResponseFromJSON(json: any): CreateWorldGameRatingResponse {
	return CreateWorldGameRatingResponseFromJSONTyped(json, false);
}
export function CreateWorldGameRatingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameRatingResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGameRatingResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGameRatingResponseToJSON(value?: CreateWorldGameRatingResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGameRatingResponseDataToJSON(value.data),
	};
}
