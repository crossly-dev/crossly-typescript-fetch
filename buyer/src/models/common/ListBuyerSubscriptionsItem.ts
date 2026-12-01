export interface ListBuyerSubscriptionsItem {
	id: string;
	status: string;
	intervalDays: number;
	discountBps: number;
	nextRunAt: string;
	slug?: string | null;
	title?: string | null;
}
export function ListBuyerSubscriptionsItemFromJSON(json: any): ListBuyerSubscriptionsItem {
	return ListBuyerSubscriptionsItemFromJSONTyped(json, false);
}
export function ListBuyerSubscriptionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerSubscriptionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'intervalDays': json['intervalDays'],
		'discountBps': json['discountBps'],
		'nextRunAt': json['nextRunAt'],
		'slug': json['slug'] ?? undefined,
		'title': json['title'] ?? undefined,
	};
}
export function ListBuyerSubscriptionsItemToJSON(value?: ListBuyerSubscriptionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'intervalDays': value.intervalDays,
		'discountBps': value.discountBps,
		'nextRunAt': value.nextRunAt,
		'slug': value.slug,
		'title': value.title,
	};
}
