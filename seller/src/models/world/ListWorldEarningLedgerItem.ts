export interface ListWorldEarningLedgerItem {
	id: string;
	source: string;
	entryKind: string;
	experienceId?: string | null;
	orderRef?: string | null;
	productRef?: string | null;
	productName?: string | null;
	grossCents?: number | null;
	netCents?: number | null;
	shareBps?: number | null;
	amountCents: number;
	state: ListWorldEarningLedgerItemStateEnum;
	maturesAt: string;
	termsVersion: number;
	createdAt: string;
}
export enum ListWorldEarningLedgerItemStateEnum {
	Available = 'available',
	Pending = 'pending',
	Paid = 'paid',
	Held = 'held'
}
export function ListWorldEarningLedgerItemFromJSON(json: any): ListWorldEarningLedgerItem {
	return ListWorldEarningLedgerItemFromJSONTyped(json, false);
}
export function ListWorldEarningLedgerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldEarningLedgerItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'source': json['source'],
		'entryKind': json['entryKind'],
		'experienceId': json['experienceId'] ?? undefined,
		'orderRef': json['orderRef'] ?? undefined,
		'productRef': json['productRef'] ?? undefined,
		'productName': json['productName'] ?? undefined,
		'grossCents': json['grossCents'] ?? undefined,
		'netCents': json['netCents'] ?? undefined,
		'shareBps': json['shareBps'] ?? undefined,
		'amountCents': json['amountCents'],
		'state': json['state'],
		'maturesAt': json['maturesAt'],
		'termsVersion': json['termsVersion'],
		'createdAt': json['createdAt'],
	};
}
export function ListWorldEarningLedgerItemToJSON(value?: ListWorldEarningLedgerItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'source': value.source,
		'entryKind': value.entryKind,
		'experienceId': value.experienceId,
		'orderRef': value.orderRef,
		'productRef': value.productRef,
		'productName': value.productName,
		'grossCents': value.grossCents,
		'netCents': value.netCents,
		'shareBps': value.shareBps,
		'amountCents': value.amountCents,
		'state': value.state,
		'maturesAt': value.maturesAt,
		'termsVersion': value.termsVersion,
		'createdAt': value.createdAt,
	};
}
