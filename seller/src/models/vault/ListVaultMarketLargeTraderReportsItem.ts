export interface ListVaultMarketLargeTraderReportsItem {
	id: string;
	bookKey: string;
	name?: string | null;
	label?: string | null;
	heldUnits: number;
	sharePct: number;
	notionalCents?: number | null;
	status: string;
	action: ListVaultMarketLargeTraderReportsItemActionEnum;
	filedAt?: string | null;
	filedVia?: string | null;
	filing?: { [key: string]: any; } | null;
	reviewedAt?: string | null;
	firstFlaggedAt: string;
	lastSeenAt: string;
}
export enum ListVaultMarketLargeTraderReportsItemActionEnum {
	None = 'none',
	File = 'file',
	Amend = 'amend',
	Refile = 'refile'
}
export function ListVaultMarketLargeTraderReportsItemFromJSON(json: any): ListVaultMarketLargeTraderReportsItem {
	return ListVaultMarketLargeTraderReportsItemFromJSONTyped(json, false);
}
export function ListVaultMarketLargeTraderReportsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketLargeTraderReportsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'bookKey': json['bookKey'],
		'name': json['name'] ?? undefined,
		'label': json['label'] ?? undefined,
		'heldUnits': json['heldUnits'],
		'sharePct': json['sharePct'],
		'notionalCents': json['notionalCents'] ?? undefined,
		'status': json['status'],
		'action': json['action'],
		'filedAt': json['filedAt'] ?? undefined,
		'filedVia': json['filedVia'] ?? undefined,
		'filing': json['filing'] ?? undefined,
		'reviewedAt': json['reviewedAt'] ?? undefined,
		'firstFlaggedAt': json['firstFlaggedAt'],
		'lastSeenAt': json['lastSeenAt'],
	};
}
export function ListVaultMarketLargeTraderReportsItemToJSON(value?: ListVaultMarketLargeTraderReportsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'bookKey': value.bookKey,
		'name': value.name,
		'label': value.label,
		'heldUnits': value.heldUnits,
		'sharePct': value.sharePct,
		'notionalCents': value.notionalCents,
		'status': value.status,
		'action': value.action,
		'filedAt': value.filedAt,
		'filedVia': value.filedVia,
		'filing': value.filing,
		'reviewedAt': value.reviewedAt,
		'firstFlaggedAt': value.firstFlaggedAt,
		'lastSeenAt': value.lastSeenAt,
	};
}
