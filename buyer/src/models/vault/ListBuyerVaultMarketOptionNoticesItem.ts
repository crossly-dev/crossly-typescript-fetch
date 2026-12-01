export interface ListBuyerVaultMarketOptionNoticesItem {
	id: string;
	kind: ListBuyerVaultMarketOptionNoticesItemKindEnum;
	text: string;
	positionId?: string | null;
	contractId: string;
	symbol?: string | null;
	qtyMilli: number;
	settleCents?: number | null;
	cashCents?: number | null;
	detail: { [key: string]: any; };
	at: string;
}
export enum ListBuyerVaultMarketOptionNoticesItemKindEnum {
	ExpiryWarning = 'expiry_warning',
	AutoClose = 'auto_close',
	Exercised = 'exercised',
	Assigned = 'assigned',
	Abandoned = 'abandoned',
	Rolled = 'rolled'
}
export function ListBuyerVaultMarketOptionNoticesItemFromJSON(json: any): ListBuyerVaultMarketOptionNoticesItem {
	return ListBuyerVaultMarketOptionNoticesItemFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketOptionNoticesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketOptionNoticesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'text': json['text'],
		'positionId': json['positionId'] ?? undefined,
		'contractId': json['contractId'],
		'symbol': json['symbol'] ?? undefined,
		'qtyMilli': json['qtyMilli'],
		'settleCents': json['settleCents'] ?? undefined,
		'cashCents': json['cashCents'] ?? undefined,
		'detail': json['detail'],
		'at': json['at'],
	};
}
export function ListBuyerVaultMarketOptionNoticesItemToJSON(value?: ListBuyerVaultMarketOptionNoticesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'text': value.text,
		'positionId': value.positionId,
		'contractId': value.contractId,
		'symbol': value.symbol,
		'qtyMilli': value.qtyMilli,
		'settleCents': value.settleCents,
		'cashCents': value.cashCents,
		'detail': value.detail,
		'at': value.at,
	};
}
