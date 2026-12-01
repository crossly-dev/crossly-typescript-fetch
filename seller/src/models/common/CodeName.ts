export interface CodeName {
	code: string;
	name: string;
}
export function CodeNameFromJSON(json: any): CodeName {
	return CodeNameFromJSONTyped(json, false);
}
export function CodeNameFromJSONTyped(json: any, ignoreDiscriminator: boolean): CodeName {
	if (json == null) return json;
	return {
		'code': json['code'],
		'name': json['name'],
	};
}
export function CodeNameToJSON(value?: CodeName | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'name': value.name,
	};
}
