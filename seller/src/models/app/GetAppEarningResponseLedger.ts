export interface GetAppEarningResponseLedger {
	id: string;
	kind: string;
	amountCents: number;
	basisCents?: number | null;
	bps?: number | null;
	status: string;
	saleId?: string | null;
	/** The store the row belongs to (drizzle/1320); null while the app waits for a store. */
	storefrontId?: string | null;
	createdAt: Date;
}
export function GetAppEarningResponseLedgerFromJSON(json: any): GetAppEarningResponseLedger {
	return GetAppEarningResponseLedgerFromJSONTyped(json, false);
}
export function GetAppEarningResponseLedgerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAppEarningResponseLedger {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'amountCents': json['amountCents'],
		'basisCents': json['basisCents'] ?? undefined,
		'bps': json['bps'] ?? undefined,
		'status': json['status'],
		'saleId': json['saleId'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function GetAppEarningResponseLedgerToJSON(value?: GetAppEarningResponseLedger | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'amountCents': value.amountCents,
		'basisCents': value.basisCents,
		'bps': value.bps,
		'status': value.status,
		'saleId': value.saleId,
		'storefrontId': value.storefrontId,
		'createdAt': (value.createdAt.toISOString()),
	};
}
