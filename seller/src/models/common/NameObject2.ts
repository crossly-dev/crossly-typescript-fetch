export interface NameObject2 {
	name?: string | null;
}
export function NameObject2FromJSON(json: any): NameObject2 {
	return NameObject2FromJSONTyped(json, false);
}
export function NameObject2FromJSONTyped(json: any, ignoreDiscriminator: boolean): NameObject2 {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
	};
}
export function NameObject2ToJSON(value?: NameObject2 | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
