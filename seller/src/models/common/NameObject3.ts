/** A card → its set; any creation → a launch that uses it. */
export interface NameObject3 {
	name: string;
}
export function NameObject3FromJSON(json: any): NameObject3 {
	return NameObject3FromJSONTyped(json, false);
}
export function NameObject3FromJSONTyped(json: any, ignoreDiscriminator: boolean): NameObject3 {
	if (json == null) return json;
	return {
		'name': json['name'],
	};
}
export function NameObject3ToJSON(value?: NameObject3 | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
