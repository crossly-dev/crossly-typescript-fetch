export interface UpdateWorldConventionHallRequest {
	doc: any | null;
	expectedVersion: number;
}
export function UpdateWorldConventionHallRequestFromJSON(json: any): UpdateWorldConventionHallRequest {
	return UpdateWorldConventionHallRequestFromJSONTyped(json, false);
}
export function UpdateWorldConventionHallRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionHallRequest {
	if (json == null) return json;
	return {
		'doc': json['doc'],
		'expectedVersion': json['expectedVersion'],
	};
}
export function UpdateWorldConventionHallRequestToJSON(value?: UpdateWorldConventionHallRequest | null): any {
	if (value == null) return value;
	return {
		'doc': value.doc,
		'expectedVersion': value.expectedVersion,
	};
}
