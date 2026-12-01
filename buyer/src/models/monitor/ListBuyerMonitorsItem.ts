export interface ListBuyerMonitorsItem {
	active: boolean;
	pausedReason?: string | null;
	matchCount: number;
	lastCheckedAt?: string | null;
	lastMatchAt?: string | null;
	createdAt: string;
	webhookSecret?: string | null;
	id: string;
	name: string;
	kind: ListBuyerMonitorsItemKindEnum;
	delivery: ListBuyerMonitorsItemDeliveryEnum;
	webhookUrl?: string | null;
}
export enum ListBuyerMonitorsItemKindEnum {
	NewListing = 'new_listing',
	PriceDrop = 'price_drop',
	BackInStock = 'back_in_stock'
}/**
*/
export enum ListBuyerMonitorsItemDeliveryEnum {
	Webhook = 'webhook',
	Poll = 'poll'
}
export function ListBuyerMonitorsItemFromJSON(json: any): ListBuyerMonitorsItem {
	return ListBuyerMonitorsItemFromJSONTyped(json, false);
}
export function ListBuyerMonitorsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerMonitorsItem {
	if (json == null) return json;
	return {
		'active': json['active'],
		'pausedReason': json['pausedReason'] ?? undefined,
		'matchCount': json['matchCount'],
		'lastCheckedAt': json['lastCheckedAt'] ?? undefined,
		'lastMatchAt': json['lastMatchAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'webhookSecret': json['webhookSecret'] ?? undefined,
		'id': json['id'],
		'name': json['name'],
		'kind': json['kind'],
		'delivery': json['delivery'],
		'webhookUrl': json['webhookUrl'] ?? undefined,
	};
}
export function ListBuyerMonitorsItemToJSON(value?: ListBuyerMonitorsItem | null): any {
	if (value == null) return value;
	return {
		'active': value.active,
		'pausedReason': value.pausedReason,
		'matchCount': value.matchCount,
		'lastCheckedAt': value.lastCheckedAt,
		'lastMatchAt': value.lastMatchAt,
		'createdAt': value.createdAt,
		'webhookSecret': value.webhookSecret,
		'id': value.id,
		'name': value.name,
		'kind': value.kind,
		'delivery': value.delivery,
		'webhookUrl': value.webhookUrl,
	};
}
