export interface ListVaultMarketProEventsItem {
	createdAt: Date;
	userId: string;
	kind: string;
	quantity?: number | null;
	orderId: string;
	detail?: { [key: string]: any; } | null;
	priceCents?: number | null;
	tradeId?: string | null;
	seq: number;
}
export function ListVaultMarketProEventsItemFromJSON(json: any): ListVaultMarketProEventsItem {
	return ListVaultMarketProEventsItemFromJSONTyped(json, false);
}
export function ListVaultMarketProEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProEventsItem {
	if (json == null) return json;
	return {
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'kind': json['kind'],
		'quantity': json['quantity'] ?? undefined,
		'orderId': json['orderId'],
		'detail': json['detail'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'tradeId': json['tradeId'] ?? undefined,
		'seq': json['seq'],
	};
}
export function ListVaultMarketProEventsItemToJSON(value?: ListVaultMarketProEventsItem | null): any {
	if (value == null) return value;
	return {
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'kind': value.kind,
		'quantity': value.quantity,
		'orderId': value.orderId,
		'detail': value.detail,
		'priceCents': value.priceCents,
		'tradeId': value.tradeId,
		'seq': value.seq,
	};
}
