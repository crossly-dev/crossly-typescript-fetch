export interface DeleteConnectionOwnAppResponseData {
	connectionsEnded: number;
}
export function DeleteConnectionOwnAppResponseDataFromJSON(json: any): DeleteConnectionOwnAppResponseData {
	return DeleteConnectionOwnAppResponseDataFromJSONTyped(json, false);
}
export function DeleteConnectionOwnAppResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteConnectionOwnAppResponseData {
	if (json == null) return json;
	return {
		'connectionsEnded': json['connectionsEnded'],
	};
}
export function DeleteConnectionOwnAppResponseDataToJSON(value?: DeleteConnectionOwnAppResponseData | null): any {
	if (value == null) return value;
	return {
		'connectionsEnded': value.connectionsEnded,
	};
}
