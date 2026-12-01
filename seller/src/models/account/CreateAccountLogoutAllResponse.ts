export interface CreateAccountLogoutAllResponse {
	ok: boolean;
	revokedCount: number;
}
export function CreateAccountLogoutAllResponseFromJSON(json: any): CreateAccountLogoutAllResponse {
	return CreateAccountLogoutAllResponseFromJSONTyped(json, false);
}
export function CreateAccountLogoutAllResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAccountLogoutAllResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'revokedCount': json['revokedCount'],
	};
}
export function CreateAccountLogoutAllResponseToJSON(value?: CreateAccountLogoutAllResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'revokedCount': value.revokedCount,
	};
}
