export interface PathText {
	path: string;
	text: string;
}
export function PathTextFromJSON(json: any): PathText {
	return PathTextFromJSONTyped(json, false);
}
export function PathTextFromJSONTyped(json: any, ignoreDiscriminator: boolean): PathText {
	if (json == null) return json;
	return {
		'path': json['path'],
		'text': json['text'],
	};
}
export function PathTextToJSON(value?: PathText | null): any {
	if (value == null) return value;
	return {
		'path': value.path,
		'text': value.text,
	};
}
