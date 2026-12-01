export interface GetWorldAssistantStatusResponseDataModels {
	build: string;
	quick: string;
}
export function GetWorldAssistantStatusResponseDataModelsFromJSON(json: any): GetWorldAssistantStatusResponseDataModels {
	return GetWorldAssistantStatusResponseDataModelsFromJSONTyped(json, false);
}
export function GetWorldAssistantStatusResponseDataModelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAssistantStatusResponseDataModels {
	if (json == null) return json;
	return {
		'build': json['build'],
		'quick': json['quick'],
	};
}
export function GetWorldAssistantStatusResponseDataModelsToJSON(value?: GetWorldAssistantStatusResponseDataModels | null): any {
	if (value == null) return value;
	return {
		'build': value.build,
		'quick': value.quick,
	};
}
