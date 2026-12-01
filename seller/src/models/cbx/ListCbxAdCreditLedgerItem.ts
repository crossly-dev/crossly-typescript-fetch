export interface ListCbxAdCreditLedgerItem {
	id: string;
	deltaCents: number;
	kind: string;
	baseUnitsPaid?: string | null;
	centsPerToken?: number | null;
	txSig?: string | null;
	externalId?: string | null;
	memo?: string | null;
	createdAt: string;
}
export function ListCbxAdCreditLedgerItemFromJSON(json: any): ListCbxAdCreditLedgerItem {
	return ListCbxAdCreditLedgerItemFromJSONTyped(json, false);
}
export function ListCbxAdCreditLedgerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxAdCreditLedgerItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'deltaCents': json['deltaCents'],
		'kind': json['kind'],
		'baseUnitsPaid': json['baseUnitsPaid'] ?? undefined,
		'centsPerToken': json['centsPerToken'] ?? undefined,
		'txSig': json['txSig'] ?? undefined,
		'externalId': json['externalId'] ?? undefined,
		'memo': json['memo'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListCbxAdCreditLedgerItemToJSON(value?: ListCbxAdCreditLedgerItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'deltaCents': value.deltaCents,
		'kind': value.kind,
		'baseUnitsPaid': value.baseUnitsPaid,
		'centsPerToken': value.centsPerToken,
		'txSig': value.txSig,
		'externalId': value.externalId,
		'memo': value.memo,
		'createdAt': value.createdAt,
	};
}
