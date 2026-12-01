export interface GetVaultMarketAdvanceQuoteResponseUnit {
	maxCents: number;
	eligible: boolean;
	reason?: string | null;
	vaultItemId: string;
	skuName?: string | null;
	bookKey?: string | null;
	tier?: GetVaultMarketAdvanceQuoteResponseUnitTierEnum;
	markCents?: number | null;
	/** The mark's quality (A/B/C/none, services/vault-markets/marks.ts readMark): only A and B carry a loan. */
	markQuality?: string | null;
	maxLtvBps: number;
	liqLtvBps: number;
}
export enum GetVaultMarketAdvanceQuoteResponseUnitTierEnum {
	Closed = 'closed',
	Standard = 'standard',
	Deep = 'deep',
	Thin = 'thin'
}
export function GetVaultMarketAdvanceQuoteResponseUnitFromJSON(json: any): GetVaultMarketAdvanceQuoteResponseUnit {
	return GetVaultMarketAdvanceQuoteResponseUnitFromJSONTyped(json, false);
}
export function GetVaultMarketAdvanceQuoteResponseUnitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAdvanceQuoteResponseUnit {
	if (json == null) return json;
	return {
		'maxCents': json['maxCents'],
		'eligible': json['eligible'],
		'reason': json['reason'] ?? undefined,
		'vaultItemId': json['vaultItemId'],
		'skuName': json['skuName'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'tier': json['tier'] ?? undefined,
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'] ?? undefined,
		'maxLtvBps': json['maxLtvBps'],
		'liqLtvBps': json['liqLtvBps'],
	};
}
export function GetVaultMarketAdvanceQuoteResponseUnitToJSON(value?: GetVaultMarketAdvanceQuoteResponseUnit | null): any {
	if (value == null) return value;
	return {
		'maxCents': value.maxCents,
		'eligible': value.eligible,
		'reason': value.reason,
		'vaultItemId': value.vaultItemId,
		'skuName': value.skuName,
		'bookKey': value.bookKey,
		'tier': value.tier,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'maxLtvBps': value.maxLtvBps,
		'liqLtvBps': value.liqLtvBps,
	};
}
