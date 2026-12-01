export interface UpdateWorldHomeBuilderRequest {
	userIds: Array<string>;
}
export function UpdateWorldHomeBuilderRequestFromJSON(json: any): UpdateWorldHomeBuilderRequest {
	return UpdateWorldHomeBuilderRequestFromJSONTyped(json, false);
}
export function UpdateWorldHomeBuilderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeBuilderRequest {
	if (json == null) return json;
	return {
		'userIds': json['userIds'],
	};
}
export function UpdateWorldHomeBuilderRequestToJSON(value?: UpdateWorldHomeBuilderRequest | null): any {
	if (value == null) return value;
	return {
		'userIds': value.userIds,
	};
}
