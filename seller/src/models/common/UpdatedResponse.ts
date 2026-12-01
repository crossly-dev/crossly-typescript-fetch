export interface UpdatedResponse {
	updated: number;
}
export function UpdatedResponseFromJSON(json: any): UpdatedResponse {
	return UpdatedResponseFromJSONTyped(json, false);
}
export function UpdatedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatedResponse {
	if (json == null) return json;
	return {
		'updated': json['updated'],
	};
}
export function UpdatedResponseToJSON(value?: UpdatedResponse | null): any {
	if (value == null) return value;
	return {
		'updated': value.updated,
	};
}
