import { ListBuyerLayawaysItemSchedule, ListBuyerLayawaysItemScheduleFromJSON, ListBuyerLayawaysItemScheduleToJSON } from './ListBuyerLayawaysItemSchedule.ts';
export interface ListBuyerLayawaysItem {
	id: string;
	purchaseId: string;
	status: string;
	title: string;
	slug?: string | null;
	imageUrl: string;
	priceCents: number;
	depositCents: number;
	paidCents: number;
	remainingCents: number;
	nextDueAt?: string | null;
	finalDueAt: string;
	lastError?: string | null;
	cancelFeeCents: number;
	paidInFullAt?: string | null;
	cancelledAt?: string | null;
	schedule: Array<ListBuyerLayawaysItemSchedule>;
}
export function ListBuyerLayawaysItemFromJSON(json: any): ListBuyerLayawaysItem {
	return ListBuyerLayawaysItemFromJSONTyped(json, false);
}
export function ListBuyerLayawaysItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLayawaysItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'purchaseId': json['purchaseId'],
		'status': json['status'],
		'title': json['title'],
		'slug': json['slug'] ?? undefined,
		'imageUrl': json['imageUrl'],
		'priceCents': json['priceCents'],
		'depositCents': json['depositCents'],
		'paidCents': json['paidCents'],
		'remainingCents': json['remainingCents'],
		'nextDueAt': json['nextDueAt'] ?? undefined,
		'finalDueAt': json['finalDueAt'],
		'lastError': json['lastError'] ?? undefined,
		'cancelFeeCents': json['cancelFeeCents'],
		'paidInFullAt': json['paidInFullAt'] ?? undefined,
		'cancelledAt': json['cancelledAt'] ?? undefined,
		'schedule': ((json['schedule'] as Array<any>).map(ListBuyerLayawaysItemScheduleFromJSON)),
	};
}
export function ListBuyerLayawaysItemToJSON(value?: ListBuyerLayawaysItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'purchaseId': value.purchaseId,
		'status': value.status,
		'title': value.title,
		'slug': value.slug,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
		'depositCents': value.depositCents,
		'paidCents': value.paidCents,
		'remainingCents': value.remainingCents,
		'nextDueAt': value.nextDueAt,
		'finalDueAt': value.finalDueAt,
		'lastError': value.lastError,
		'cancelFeeCents': value.cancelFeeCents,
		'paidInFullAt': value.paidInFullAt,
		'cancelledAt': value.cancelledAt,
		'schedule': ((value.schedule as Array<any>).map(ListBuyerLayawaysItemScheduleToJSON)),
	};
}
