export interface CreateWorldExperiencePlaceStudioPlaytestStopResponseData {
	stopped: Array<string>;
	stopping: Array<string>;
}
export function CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSON(json: any): CreateWorldExperiencePlaceStudioPlaytestStopResponseData {
	return CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioPlaytestStopResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPlaytestStopResponseData {
	if (json == null) return json;
	return {
		'stopped': json['stopped'],
		'stopping': json['stopping'],
	};
}
export function CreateWorldExperiencePlaceStudioPlaytestStopResponseDataToJSON(value?: CreateWorldExperiencePlaceStudioPlaytestStopResponseData | null): any {
	if (value == null) return value;
	return {
		'stopped': value.stopped,
		'stopping': value.stopping,
	};
}
