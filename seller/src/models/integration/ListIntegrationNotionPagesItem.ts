export interface ListIntegrationNotionPagesItem {
	id: string;
	title: string;
	url?: string | null;
	/** An emoji, or null (file/external icons are not shown). */
	icon?: string | null;
}
export function ListIntegrationNotionPagesItemFromJSON(json: any): ListIntegrationNotionPagesItem {
	return ListIntegrationNotionPagesItemFromJSONTyped(json, false);
}
export function ListIntegrationNotionPagesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListIntegrationNotionPagesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'url': json['url'] ?? undefined,
		'icon': json['icon'] ?? undefined,
	};
}
export function ListIntegrationNotionPagesItemToJSON(value?: ListIntegrationNotionPagesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'url': value.url,
		'icon': value.icon,
	};
}
