export interface CreateVaultMarketValuationStatementResponseSeal {
	auditSeq: number;
	auditHash: string;
}
export function CreateVaultMarketValuationStatementResponseSealFromJSON(json: any): CreateVaultMarketValuationStatementResponseSeal {
	return CreateVaultMarketValuationStatementResponseSealFromJSONTyped(json, false);
}
export function CreateVaultMarketValuationStatementResponseSealFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseSeal {
	if (json == null) return json;
	return {
		'auditSeq': json['auditSeq'],
		'auditHash': json['auditHash'],
	};
}
export function CreateVaultMarketValuationStatementResponseSealToJSON(value?: CreateVaultMarketValuationStatementResponseSeal | null): any {
	if (value == null) return value;
	return {
		'auditSeq': value.auditSeq,
		'auditHash': value.auditHash,
	};
}
