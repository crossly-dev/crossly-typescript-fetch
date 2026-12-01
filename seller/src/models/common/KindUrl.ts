export interface KindUrl {
	kind: string;
	url: string;
}
export function KindUrlFromJSON(json: any): KindUrl {
	return KindUrlFromJSONTyped(json, false);
}
export function KindUrlFromJSONTyped(json: any, ignoreDiscriminator: boolean): KindUrl {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'url': json['url'],
	};
}
export function KindUrlToJSON(value?: KindUrl | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'url': value.url,
	};
}
