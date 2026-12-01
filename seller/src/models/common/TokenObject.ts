export interface TokenObject {
	token: string;
}
export function TokenObjectFromJSON(json: any): TokenObject {
	return TokenObjectFromJSONTyped(json, false);
}
export function TokenObjectFromJSONTyped(json: any, ignoreDiscriminator: boolean): TokenObject {
	if (json == null) return json;
	return {
		'token': json['token'],
	};
}
export function TokenObjectToJSON(value?: TokenObject | null): any {
	if (value == null) return value;
	return {
		'token': value.token,
	};
}
