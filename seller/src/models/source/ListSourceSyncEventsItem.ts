export interface ListSourceSyncEventsItem {
	id: string;
	platform: string;
	trigger: string;
	topic?: string | null;
	sourceProductId?: string | null;
	outcome: string;
	fields?: Array<string> | null;
	listingId?: string | null;
	error?: string | null;
	createdAt: Date;
}
export function ListSourceSyncEventsItemFromJSON(json: any): ListSourceSyncEventsItem {
	return ListSourceSyncEventsItemFromJSONTyped(json, false);
}
export function ListSourceSyncEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSourceSyncEventsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'trigger': json['trigger'],
		'topic': json['topic'] ?? undefined,
		'sourceProductId': json['sourceProductId'] ?? undefined,
		'outcome': json['outcome'],
		'fields': json['fields'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'error': json['error'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListSourceSyncEventsItemToJSON(value?: ListSourceSyncEventsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'trigger': value.trigger,
		'topic': value.topic,
		'sourceProductId': value.sourceProductId,
		'outcome': value.outcome,
		'fields': value.fields,
		'listingId': value.listingId,
		'error': value.error,
		'createdAt': (value.createdAt.toISOString()),
	};
}
