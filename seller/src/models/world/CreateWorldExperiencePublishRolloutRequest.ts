export interface CreateWorldExperiencePublishRolloutRequest {
	percent: number;
}
export function CreateWorldExperiencePublishRolloutRequestFromJSON(json: any): CreateWorldExperiencePublishRolloutRequest {
	return CreateWorldExperiencePublishRolloutRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePublishRolloutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePublishRolloutRequest {
	if (json == null) return json;
	return {
		'percent': json['percent'],
	};
}
export function CreateWorldExperiencePublishRolloutRequestToJSON(value?: CreateWorldExperiencePublishRolloutRequest | null): any {
	if (value == null) return value;
	return {
		'percent': value.percent,
	};
}
