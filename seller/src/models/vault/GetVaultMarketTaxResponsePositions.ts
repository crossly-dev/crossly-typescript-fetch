export interface GetVaultMarketTaxResponsePositions {
	id: string;
	kind: string;
	status: string;
	title?: string | null;
	bookKey: string;
	openedAt?: string | null;
	closedAt?: string | null;
	entryCents?: number | null;
	exitCents?: number | null;
	realizedPnlCents: number;
	term?: GetVaultMarketTaxResponsePositionsTermEnum;
}
export enum GetVaultMarketTaxResponsePositionsTermEnum {
	Short = 'short',
	Long = 'long'
}
export function GetVaultMarketTaxResponsePositionsFromJSON(json: any): GetVaultMarketTaxResponsePositions {
	return GetVaultMarketTaxResponsePositionsFromJSONTyped(json, false);
}
export function GetVaultMarketTaxResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponsePositions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'status': json['status'],
		'title': json['title'] ?? undefined,
		'bookKey': json['bookKey'],
		'openedAt': json['openedAt'] ?? undefined,
		'closedAt': json['closedAt'] ?? undefined,
		'entryCents': json['entryCents'] ?? undefined,
		'exitCents': json['exitCents'] ?? undefined,
		'realizedPnlCents': json['realizedPnlCents'],
		'term': json['term'] ?? undefined,
	};
}
export function GetVaultMarketTaxResponsePositionsToJSON(value?: GetVaultMarketTaxResponsePositions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'status': value.status,
		'title': value.title,
		'bookKey': value.bookKey,
		'openedAt': value.openedAt,
		'closedAt': value.closedAt,
		'entryCents': value.entryCents,
		'exitCents': value.exitCents,
		'realizedPnlCents': value.realizedPnlCents,
		'term': value.term,
	};
}
