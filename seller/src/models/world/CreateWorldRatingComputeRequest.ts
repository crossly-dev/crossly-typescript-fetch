export interface CreateWorldRatingComputeRequest {
	answers: { [key: string]: any; };
}
export function CreateWorldRatingComputeRequestFromJSON(json: any): CreateWorldRatingComputeRequest {
	return CreateWorldRatingComputeRequestFromJSONTyped(json, false);
}
export function CreateWorldRatingComputeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldRatingComputeRequest {
	if (json == null) return json;
	return {
		'answers': json['answers'],
	};
}
export function CreateWorldRatingComputeRequestToJSON(value?: CreateWorldRatingComputeRequest | null): any {
	if (value == null) return value;
	return {
		'answers': value.answers,
	};
}
