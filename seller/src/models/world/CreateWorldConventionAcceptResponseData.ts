export interface CreateWorldConventionAcceptResponseData {
	tableIndex: number;
}
export function CreateWorldConventionAcceptResponseDataFromJSON(json: any): CreateWorldConventionAcceptResponseData {
	return CreateWorldConventionAcceptResponseDataFromJSONTyped(json, false);
}
export function CreateWorldConventionAcceptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionAcceptResponseData {
	if (json == null) return json;
	return {
		'tableIndex': json['tableIndex'],
	};
}
export function CreateWorldConventionAcceptResponseDataToJSON(value?: CreateWorldConventionAcceptResponseData | null): any {
	if (value == null) return value;
	return {
		'tableIndex': value.tableIndex,
	};
}
