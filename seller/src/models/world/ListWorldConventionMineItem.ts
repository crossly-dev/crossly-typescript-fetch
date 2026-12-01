export interface ListWorldConventionMineItem {
	/** 'host' when I am running it, otherwise my exhibitor status. */
	role: ListWorldConventionMineItemRoleEnum;
	/** My stand, once I have one. */
	tableIndex?: number | null;
	/**
	 * What I actually agreed to, not what the event currently advertises.
	 * 
	 * Surfaced so a seller can see their own terms — the whole point of
	 * snapshotting them is defeated if the only place they are visible is
	 * a database column.
	 */
	agreedEntryFeeCents?: number | null;
	agreedRevenueShareBps?: number | null;
	id: string;
	title: string;
	categorySlug?: string | null;
	startsAt: Date;
	endsAt: Date;
	status: string;
	entryModel: string;
	entryFeeCents?: number | null;
	revenueShareBps?: number | null;
	tableCount: number;
	/** How many stands are taken. A count, never a roster — see the docblock. */
	exhibitorCount: number;
	/** The room it is held in, so a card can link straight into it. */
	publicSlug?: string | null;
	/** A full-page convention (a rented hall, booth tiers; spec WD4): sellers book a tier on its booth page. */
	tiered: boolean;
	/** When the doors open for visitors: the start (or when the host takes it live, if sooner). */
	doorsOpenAt: Date;
	/** For a signed-in viewer (doors.ts): when THEIR doors open (earlier with live_early_entry), and whether they are. */
	yourDoorsOpenAt?: string | null;
	doorsOpen?: boolean | null;
}
export enum ListWorldConventionMineItemRoleEnum {
	Host = 'host',
	Accepted = 'accepted',
	Declined = 'declined',
	Applied = 'applied',
	Withdrawn = 'withdrawn',
	Invited = 'invited'
}
export function ListWorldConventionMineItemFromJSON(json: any): ListWorldConventionMineItem {
	return ListWorldConventionMineItemFromJSONTyped(json, false);
}
export function ListWorldConventionMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionMineItem {
	if (json == null) return json;
	return {
		'role': json['role'],
		'tableIndex': json['tableIndex'] ?? undefined,
		'agreedEntryFeeCents': json['agreedEntryFeeCents'] ?? undefined,
		'agreedRevenueShareBps': json['agreedRevenueShareBps'] ?? undefined,
		'id': json['id'],
		'title': json['title'],
		'categorySlug': json['categorySlug'] ?? undefined,
		'startsAt': (new Date(json['startsAt'])),
		'endsAt': (new Date(json['endsAt'])),
		'status': json['status'],
		'entryModel': json['entryModel'],
		'entryFeeCents': json['entryFeeCents'] ?? undefined,
		'revenueShareBps': json['revenueShareBps'] ?? undefined,
		'tableCount': json['tableCount'],
		'exhibitorCount': json['exhibitorCount'],
		'publicSlug': json['publicSlug'] ?? undefined,
		'tiered': json['tiered'],
		'doorsOpenAt': (new Date(json['doorsOpenAt'])),
		'yourDoorsOpenAt': json['yourDoorsOpenAt'] ?? undefined,
		'doorsOpen': json['doorsOpen'] ?? undefined,
	};
}
export function ListWorldConventionMineItemToJSON(value?: ListWorldConventionMineItem | null): any {
	if (value == null) return value;
	return {
		'role': value.role,
		'tableIndex': value.tableIndex,
		'agreedEntryFeeCents': value.agreedEntryFeeCents,
		'agreedRevenueShareBps': value.agreedRevenueShareBps,
		'id': value.id,
		'title': value.title,
		'categorySlug': value.categorySlug,
		'startsAt': (value.startsAt.toISOString()),
		'endsAt': (value.endsAt.toISOString()),
		'status': value.status,
		'entryModel': value.entryModel,
		'entryFeeCents': value.entryFeeCents,
		'revenueShareBps': value.revenueShareBps,
		'tableCount': value.tableCount,
		'exhibitorCount': value.exhibitorCount,
		'publicSlug': value.publicSlug,
		'tiered': value.tiered,
		'doorsOpenAt': (value.doorsOpenAt.toISOString()),
		'yourDoorsOpenAt': value.yourDoorsOpenAt,
		'doorsOpen': value.doorsOpen,
	};
}
