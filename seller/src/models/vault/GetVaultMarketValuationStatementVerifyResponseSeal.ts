export interface GetVaultMarketValuationStatementVerifyResponseSeal {
	auditSeq?: number | null;
	ok: boolean;
}
export function GetVaultMarketValuationStatementVerifyResponseSealFromJSON(json: any): GetVaultMarketValuationStatementVerifyResponseSeal {
	return GetVaultMarketValuationStatementVerifyResponseSealFromJSONTyped(json, false);
}
export function GetVaultMarketValuationStatementVerifyResponseSealFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValuationStatementVerifyResponseSeal {
	if (json == null) return json;
	return {
		'auditSeq': json['auditSeq'] ?? undefined,
		'ok': json['ok'],
	};
}
export function GetVaultMarketValuationStatementVerifyResponseSealToJSON(value?: GetVaultMarketValuationStatementVerifyResponseSeal | null): any {
	if (value == null) return value;
	return {
		'auditSeq': value.auditSeq,
		'ok': value.ok,
	};
}
