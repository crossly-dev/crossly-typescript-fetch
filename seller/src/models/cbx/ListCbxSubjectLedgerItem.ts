export interface ListCbxSubjectLedgerItem {
	id: string;
	deltaBaseUnits: string;
	kind: string;
	memo?: string | null;
	createdAt: Date;
}
export function ListCbxSubjectLedgerItemFromJSON(json: any): ListCbxSubjectLedgerItem {
	return ListCbxSubjectLedgerItemFromJSONTyped(json, false);
}
export function ListCbxSubjectLedgerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxSubjectLedgerItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'deltaBaseUnits': json['deltaBaseUnits'],
		'kind': json['kind'],
		'memo': json['memo'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
	};
}
export function ListCbxSubjectLedgerItemToJSON(value?: ListCbxSubjectLedgerItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'deltaBaseUnits': value.deltaBaseUnits,
		'kind': value.kind,
		'memo': value.memo,
		'createdAt': (value.createdAt.toISOString()),
	};
}
