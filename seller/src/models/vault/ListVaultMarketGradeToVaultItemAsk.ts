export interface ListVaultMarketGradeToVaultItemAsk {
	id: string;
	priceCents: number;
	status: string;
}
export function ListVaultMarketGradeToVaultItemAskFromJSON(json: any): ListVaultMarketGradeToVaultItemAsk {
	return ListVaultMarketGradeToVaultItemAskFromJSONTyped(json, false);
}
export function ListVaultMarketGradeToVaultItemAskFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemAsk {
	if (json == null) return json;
	return {
		'id': json['id'],
		'priceCents': json['priceCents'],
		'status': json['status'],
	};
}
export function ListVaultMarketGradeToVaultItemAskToJSON(value?: ListVaultMarketGradeToVaultItemAsk | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'priceCents': value.priceCents,
		'status': value.status,
	};
}
