export interface OkResponse {
	ok: boolean;
}
export function OkResponseFromJSON(json: any): OkResponse {
	return OkResponseFromJSONTyped(json, false);
}
export function OkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): OkResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
	};
}
export function OkResponseToJSON(value?: OkResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
	};
}
