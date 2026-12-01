export interface LabelUrl {
	label: string;
	url: string;
}
export function LabelUrlFromJSON(json: any): LabelUrl {
	return LabelUrlFromJSONTyped(json, false);
}
export function LabelUrlFromJSONTyped(json: any, ignoreDiscriminator: boolean): LabelUrl {
	if (json == null) return json;
	return {
		'label': json['label'],
		'url': json['url'],
	};
}
export function LabelUrlToJSON(value?: LabelUrl | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'url': value.url,
	};
}
