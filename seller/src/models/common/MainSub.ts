export interface MainSub {
	main?: string | null;
	sub?: string | null;
}
export function MainSubFromJSON(json: any): MainSub {
	return MainSubFromJSONTyped(json, false);
}
export function MainSubFromJSONTyped(json: any, ignoreDiscriminator: boolean): MainSub {
	if (json == null) return json;
	return {
		'main': json['main'] ?? undefined,
		'sub': json['sub'] ?? undefined,
	};
}
export function MainSubToJSON(value?: MainSub | null): any {
	if (value == null) return value;
	return {
		'main': value.main,
		'sub': value.sub,
	};
}
