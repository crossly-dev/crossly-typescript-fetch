export interface CreateProductFeedRequestSettingsUtm {
	enabled?: boolean;
	source?: string | null;
	medium?: string | null;
	campaign?: string | null;
	content?: string | null;
	term?: string | null;
}
export function CreateProductFeedRequestSettingsUtmFromJSON(json: any): CreateProductFeedRequestSettingsUtm {
	return CreateProductFeedRequestSettingsUtmFromJSONTyped(json, false);
}
export function CreateProductFeedRequestSettingsUtmFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettingsUtm {
	if (json == null) return json;
	return {
		'enabled': json['enabled'] ?? undefined,
		'source': json['source'] ?? undefined,
		'medium': json['medium'] ?? undefined,
		'campaign': json['campaign'] ?? undefined,
		'content': json['content'] ?? undefined,
		'term': json['term'] ?? undefined,
	};
}
export function CreateProductFeedRequestSettingsUtmToJSON(value?: CreateProductFeedRequestSettingsUtm | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'source': value.source,
		'medium': value.medium,
		'campaign': value.campaign,
		'content': value.content,
		'term': value.term,
	};
}
