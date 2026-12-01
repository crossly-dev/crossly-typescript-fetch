export interface ListVaultMarketDigestHistoryItem {
	week: string;
	status: string;
	channels: Array<string>;
	summary?: { [key: string]: any; } | null;
	createdAt: Date;
}
export function ListVaultMarketDigestHistoryItemFromJSON(json: any): ListVaultMarketDigestHistoryItem {
	return ListVaultMarketDigestHistoryItemFromJSONTyped(json, false);
}
export function ListVaultMarketDigestHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDigestHistoryItem {
	if (json == null) return json;
	return {
		'week': json['week'],
		'status': json['status'],
		'channels': json['channels'],
		'summary': json['summary'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListVaultMarketDigestHistoryItemToJSON(value?: ListVaultMarketDigestHistoryItem | null): any {
	if (value == null) return value;
	return {
		'week': value.week,
		'status': value.status,
		'channels': value.channels,
		'summary': value.summary,
		'createdAt': (value.createdAt.toISOString()),
	};
}
