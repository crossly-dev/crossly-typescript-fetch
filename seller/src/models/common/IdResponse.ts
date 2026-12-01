export interface IdResponse {
	id: string;
}
export function IdResponseFromJSON(json: any): IdResponse {
	return IdResponseFromJSONTyped(json, false);
}
export function IdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IdResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
	};
}
export function IdResponseToJSON(value?: IdResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
	};
}
