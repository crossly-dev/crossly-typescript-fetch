export interface IntegrationNotionResponseDataParentPage {
	id: string;
	title?: string | null;
	url?: string | null;
}
export function IntegrationNotionResponseDataParentPageFromJSON(json: any): IntegrationNotionResponseDataParentPage {
	return IntegrationNotionResponseDataParentPageFromJSONTyped(json, false);
}
export function IntegrationNotionResponseDataParentPageFromJSONTyped(json: any, ignoreDiscriminator: boolean): IntegrationNotionResponseDataParentPage {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'url': json['url'] ?? undefined,
	};
}
export function IntegrationNotionResponseDataParentPageToJSON(value?: IntegrationNotionResponseDataParentPage | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'url': value.url,
	};
}
