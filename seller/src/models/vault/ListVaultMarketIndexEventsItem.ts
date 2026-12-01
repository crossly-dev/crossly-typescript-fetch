export interface ListVaultMarketIndexEventsItem {
	id: string;
	index?: string | null;
	indexName?: string | null;
	kind: string;
	announcedAt: string;
	effectiveAt: string;
	methodVersion: string;
	reason?: string | null;
}
export function ListVaultMarketIndexEventsItemFromJSON(json: any): ListVaultMarketIndexEventsItem {
	return ListVaultMarketIndexEventsItemFromJSONTyped(json, false);
}
export function ListVaultMarketIndexEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexEventsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'index': json['index'] ?? undefined,
		'indexName': json['indexName'] ?? undefined,
		'kind': json['kind'],
		'announcedAt': json['announcedAt'],
		'effectiveAt': json['effectiveAt'],
		'methodVersion': json['methodVersion'],
		'reason': json['reason'] ?? undefined,
	};
}
export function ListVaultMarketIndexEventsItemToJSON(value?: ListVaultMarketIndexEventsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'index': value.index,
		'indexName': value.indexName,
		'kind': value.kind,
		'announcedAt': value.announcedAt,
		'effectiveAt': value.effectiveAt,
		'methodVersion': value.methodVersion,
		'reason': value.reason,
	};
}
