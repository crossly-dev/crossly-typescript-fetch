export interface GetVaultMarketCallItem {
	id: string;
	kind: GetVaultMarketCallItemKindEnum;
	closedAt?: string | null;
	priceCents?: number | null;
	units: number;
}
export enum GetVaultMarketCallItemKindEnum {
	Daily = 'daily',
	Open = 'open',
	BuyIn = 'buy_in',
	SellOff = 'sell_off',
	Reopen = 'reopen',
	Periodic = 'periodic'
}
export function GetVaultMarketCallItemFromJSON(json: any): GetVaultMarketCallItem {
	return GetVaultMarketCallItemFromJSONTyped(json, false);
}
export function GetVaultMarketCallItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCallItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'closedAt': json['closedAt'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'units': json['units'],
	};
}
export function GetVaultMarketCallItemToJSON(value?: GetVaultMarketCallItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'closedAt': value.closedAt,
		'priceCents': value.priceCents,
		'units': value.units,
	};
}
