import { AverageCount, AverageCountFromJSON, AverageCountToJSON } from '../common/AverageCount.ts';
export interface CreateWorldGameRatingResponseData {
	mine: number;
	stars: AverageCount;
}
export function CreateWorldGameRatingResponseDataFromJSON(json: any): CreateWorldGameRatingResponseData {
	return CreateWorldGameRatingResponseDataFromJSONTyped(json, false);
}
export function CreateWorldGameRatingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameRatingResponseData {
	if (json == null) return json;
	return {
		'mine': json['mine'],
		'stars': AverageCountFromJSON(json['stars']),
	};
}
export function CreateWorldGameRatingResponseDataToJSON(value?: CreateWorldGameRatingResponseData | null): any {
	if (value == null) return value;
	return {
		'mine': value.mine,
		'stars': AverageCountToJSON(value.stars),
	};
}
