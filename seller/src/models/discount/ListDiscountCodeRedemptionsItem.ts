export interface ListDiscountCodeRedemptionsItem {
	id: string;
	code: string;
	orderId?: string | null;
	buyer: string;
	country?: string | null;
	region?: string | null;
	channel: string;
	subtotalCents: number;
	discountCents: number;
	refunded: boolean;
	createdAt: string;
}
export function ListDiscountCodeRedemptionsItemFromJSON(json: any): ListDiscountCodeRedemptionsItem {
	return ListDiscountCodeRedemptionsItemFromJSONTyped(json, false);
}
export function ListDiscountCodeRedemptionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodeRedemptionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'code': json['code'],
		'orderId': json['orderId'] ?? undefined,
		'buyer': json['buyer'],
		'country': json['country'] ?? undefined,
		'region': json['region'] ?? undefined,
		'channel': json['channel'],
		'subtotalCents': json['subtotalCents'],
		'discountCents': json['discountCents'],
		'refunded': json['refunded'],
		'createdAt': json['createdAt'],
	};
}
export function ListDiscountCodeRedemptionsItemToJSON(value?: ListDiscountCodeRedemptionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'code': value.code,
		'orderId': value.orderId,
		'buyer': value.buyer,
		'country': value.country,
		'region': value.region,
		'channel': value.channel,
		'subtotalCents': value.subtotalCents,
		'discountCents': value.discountCents,
		'refunded': value.refunded,
		'createdAt': value.createdAt,
	};
}
