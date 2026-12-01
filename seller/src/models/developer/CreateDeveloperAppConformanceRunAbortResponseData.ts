export interface CreateDeveloperAppConformanceRunAbortResponseData {
	aborted: boolean;
}
export function CreateDeveloperAppConformanceRunAbortResponseDataFromJSON(json: any): CreateDeveloperAppConformanceRunAbortResponseData {
	return CreateDeveloperAppConformanceRunAbortResponseDataFromJSONTyped(json, false);
}
export function CreateDeveloperAppConformanceRunAbortResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppConformanceRunAbortResponseData {
	if (json == null) return json;
	return {
		'aborted': json['aborted'],
	};
}
export function CreateDeveloperAppConformanceRunAbortResponseDataToJSON(value?: CreateDeveloperAppConformanceRunAbortResponseData | null): any {
	if (value == null) return value;
	return {
		'aborted': value.aborted,
	};
}
