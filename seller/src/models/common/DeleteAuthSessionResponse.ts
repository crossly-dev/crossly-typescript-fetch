export interface DeleteAuthSessionResponse {
	revokedCount: number;
}
export function DeleteAuthSessionResponseFromJSON(json: any): DeleteAuthSessionResponse {
	return DeleteAuthSessionResponseFromJSONTyped(json, false);
}
export function DeleteAuthSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteAuthSessionResponse {
	if (json == null) return json;
	return {
		'revokedCount': json['revokedCount'],
	};
}
export function DeleteAuthSessionResponseToJSON(value?: DeleteAuthSessionResponse | null): any {
	if (value == null) return value;
	return {
		'revokedCount': value.revokedCount,
	};
}
