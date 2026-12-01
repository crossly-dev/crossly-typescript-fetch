export interface HrefPlace {
	href: string;
	place?: string | null;
}
export function HrefPlaceFromJSON(json: any): HrefPlace {
	return HrefPlaceFromJSONTyped(json, false);
}
export function HrefPlaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): HrefPlace {
	if (json == null) return json;
	return {
		'href': json['href'],
		'place': json['place'] ?? undefined,
	};
}
export function HrefPlaceToJSON(value?: HrefPlace | null): any {
	if (value == null) return value;
	return {
		'href': value.href,
		'place': value.place,
	};
}
