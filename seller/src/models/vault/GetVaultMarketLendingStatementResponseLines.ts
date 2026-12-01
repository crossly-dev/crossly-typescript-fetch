export interface GetVaultMarketLendingStatementResponseLines {
	loanId: string;
	bookKey: string;
	status: string;
	termDays?: number | null;
	termEndsAt?: string | null;
	returnInKind: boolean;
	aprBps: number;
	markCents?: number | null;
	markQuality: string;
	feesOwedCents: number;
	collateralCents: number;
	requiredCents?: number | null;
	coverageBps?: number | null;
	belowFloor: boolean;
}
export function GetVaultMarketLendingStatementResponseLinesFromJSON(json: any): GetVaultMarketLendingStatementResponseLines {
	return GetVaultMarketLendingStatementResponseLinesFromJSONTyped(json, false);
}
export function GetVaultMarketLendingStatementResponseLinesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketLendingStatementResponseLines {
	if (json == null) return json;
	return {
		'loanId': json['loanId'],
		'bookKey': json['bookKey'],
		'status': json['status'],
		'termDays': json['termDays'] ?? undefined,
		'termEndsAt': json['termEndsAt'] ?? undefined,
		'returnInKind': json['returnInKind'],
		'aprBps': json['aprBps'],
		'markCents': json['markCents'] ?? undefined,
		'markQuality': json['markQuality'],
		'feesOwedCents': json['feesOwedCents'],
		'collateralCents': json['collateralCents'],
		'requiredCents': json['requiredCents'] ?? undefined,
		'coverageBps': json['coverageBps'] ?? undefined,
		'belowFloor': json['belowFloor'],
	};
}
export function GetVaultMarketLendingStatementResponseLinesToJSON(value?: GetVaultMarketLendingStatementResponseLines | null): any {
	if (value == null) return value;
	return {
		'loanId': value.loanId,
		'bookKey': value.bookKey,
		'status': value.status,
		'termDays': value.termDays,
		'termEndsAt': value.termEndsAt,
		'returnInKind': value.returnInKind,
		'aprBps': value.aprBps,
		'markCents': value.markCents,
		'markQuality': value.markQuality,
		'feesOwedCents': value.feesOwedCents,
		'collateralCents': value.collateralCents,
		'requiredCents': value.requiredCents,
		'coverageBps': value.coverageBps,
		'belowFloor': value.belowFloor,
	};
}
