export interface CreateWorldGameRatingRequest {
	stars: number;
}
export function CreateWorldGameRatingRequestFromJSON(json: any): CreateWorldGameRatingRequest {
	return CreateWorldGameRatingRequestFromJSONTyped(json, false);
}
export function CreateWorldGameRatingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameRatingRequest {
	if (json == null) return json;
	return {
		'stars': json['stars'],
	};
}
export function CreateWorldGameRatingRequestToJSON(value?: CreateWorldGameRatingRequest | null): any {
	if (value == null) return value;
	return {
		'stars': value.stars,
	};
}
