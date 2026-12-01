import { exists } from '../../runtime.ts';
export interface ListWorldConventionExhibitorsItem {
	/** Their public handle. NOT their account id — see `inviteByHandle`. */
	handle: string;
	profile?: string | null;
	status: string;
	tableIndex?: number | null;
	paidAt?: Date | null;
	agreedEntryFeeCents?: number | null;
	agreedRevenueShareBps?: number | null;
}
export function ListWorldConventionExhibitorsItemFromJSON(json: any): ListWorldConventionExhibitorsItem {
	return ListWorldConventionExhibitorsItemFromJSONTyped(json, false);
}
export function ListWorldConventionExhibitorsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionExhibitorsItem {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'profile': json['profile'] ?? undefined,
		'status': json['status'],
		'tableIndex': json['tableIndex'] ?? undefined,
		'paidAt': !exists(json, 'paidAt') ? undefined : (json['paidAt'] === null ? null : new Date(json['paidAt'])),
		'agreedEntryFeeCents': json['agreedEntryFeeCents'] ?? undefined,
		'agreedRevenueShareBps': json['agreedRevenueShareBps'] ?? undefined,
	};
}
export function ListWorldConventionExhibitorsItemToJSON(value?: ListWorldConventionExhibitorsItem | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'profile': value.profile,
		'status': value.status,
		'tableIndex': value.tableIndex,
		'paidAt': value.paidAt === undefined ? undefined : (value.paidAt === null ? null : value.paidAt.toISOString()),
		'agreedEntryFeeCents': value.agreedEntryFeeCents,
		'agreedRevenueShareBps': value.agreedRevenueShareBps,
	};
}
