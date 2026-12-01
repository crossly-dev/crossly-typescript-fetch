export interface GetVaultMarketValuationStatementResponseSeal {
	auditSeq?: number | null;
	auditHash?: string | null;
}
export function GetVaultMarketValuationStatementResponseSealFromJSON(json: any): GetVaultMarketValuationStatementResponseSeal {
	return GetVaultMarketValuationStatementResponseSealFromJSONTyped(json, false);
}
export function GetVaultMarketValuationStatementResponseSealFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementResponseSeal {
	if (json == null) return json;
	return {
		'auditSeq': json['auditSeq'] ?? undefined,
		'auditHash': json['auditHash'] ?? undefined,
	};
}
export function GetVaultMarketValuationStatementResponseSealToJSON(value?: GetVaultMarketValuationStatementResponseSeal | null): any {
	if (value == null) return value;
	return {
		'auditSeq': value.auditSeq,
		'auditHash': value.auditHash,
	};
}
