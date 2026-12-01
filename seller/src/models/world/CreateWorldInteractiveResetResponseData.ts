export interface CreateWorldInteractiveResetResponseData {
	reset: boolean;
}
export function CreateWorldInteractiveResetResponseDataFromJSON(json: any): CreateWorldInteractiveResetResponseData {
	return CreateWorldInteractiveResetResponseDataFromJSONTyped(json, false);
}
export function CreateWorldInteractiveResetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveResetResponseData {
	if (json == null) return json;
	return {
		'reset': json['reset'],
	};
}
export function CreateWorldInteractiveResetResponseDataToJSON(value?: CreateWorldInteractiveResetResponseData | null): any {
	if (value == null) return value;
	return {
		'reset': value.reset,
	};
}
