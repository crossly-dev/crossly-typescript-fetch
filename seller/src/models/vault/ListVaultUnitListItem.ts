export interface ListVaultUnitListItem {
	receiptNo?: string | null;
	bookKey: string;
	shelfLocation?: string | null;
	insuredValueCents?: number | null;
	status: string;
	unitStatus: string;
	pledged: boolean;
	onLoan: boolean;
	hashedHolder: string;
}
export function ListVaultUnitListItemFromJSON(json: any): ListVaultUnitListItem {
	return ListVaultUnitListItemFromJSONTyped(json, false);
}
export function ListVaultUnitListItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultUnitListItem {
	if (json == null) return json;
	return {
		'receiptNo': json['receiptNo'] ?? undefined,
		'bookKey': json['bookKey'],
		'shelfLocation': json['shelfLocation'] ?? undefined,
		'insuredValueCents': json['insuredValueCents'] ?? undefined,
		'status': json['status'],
		'unitStatus': json['unitStatus'],
		'pledged': json['pledged'],
		'onLoan': json['onLoan'],
		'hashedHolder': json['hashedHolder'],
	};
}
export function ListVaultUnitListItemToJSON(value?: ListVaultUnitListItem | null): any {
	if (value == null) return value;
	return {
		'receiptNo': value.receiptNo,
		'bookKey': value.bookKey,
		'shelfLocation': value.shelfLocation,
		'insuredValueCents': value.insuredValueCents,
		'status': value.status,
		'unitStatus': value.unitStatus,
		'pledged': value.pledged,
		'onLoan': value.onLoan,
		'hashedHolder': value.hashedHolder,
	};
}
