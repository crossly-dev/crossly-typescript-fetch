export interface ListVaultMarketConfirmationsItem {
	tradeId: string;
	at: string;
	bookKey: string;
	title: string;
	side: ListVaultMarketConfirmationsItemSideEnum;
	priceCents: number;
	feeCents: number;
	netCents: number;
	liquidity?: string | null;
	orderId?: string | null;
	vaultItemId?: string | null;
	receiptNo?: string | null;
	status: string;
	venue: string;
}
export enum ListVaultMarketConfirmationsItemSideEnum {
	Buy = 'buy',
	Sell = 'sell'
}
export function ListVaultMarketConfirmationsItemFromJSON(json: any): ListVaultMarketConfirmationsItem {
	return ListVaultMarketConfirmationsItemFromJSONTyped(json, false);
}
export function ListVaultMarketConfirmationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketConfirmationsItem {
	if (json == null) return json;
	return {
		'tradeId': json['tradeId'],
		'at': json['at'],
		'bookKey': json['bookKey'],
		'title': json['title'],
		'side': json['side'],
		'priceCents': json['priceCents'],
		'feeCents': json['feeCents'],
		'netCents': json['netCents'],
		'liquidity': json['liquidity'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'vaultItemId': json['vaultItemId'] ?? undefined,
		'receiptNo': json['receiptNo'] ?? undefined,
		'status': json['status'],
		'venue': json['venue'],
	};
}
export function ListVaultMarketConfirmationsItemToJSON(value?: ListVaultMarketConfirmationsItem | null): any {
	if (value == null) return value;
	return {
		'tradeId': value.tradeId,
		'at': value.at,
		'bookKey': value.bookKey,
		'title': value.title,
		'side': value.side,
		'priceCents': value.priceCents,
		'feeCents': value.feeCents,
		'netCents': value.netCents,
		'liquidity': value.liquidity,
		'orderId': value.orderId,
		'vaultItemId': value.vaultItemId,
		'receiptNo': value.receiptNo,
		'status': value.status,
		'venue': value.venue,
	};
}
