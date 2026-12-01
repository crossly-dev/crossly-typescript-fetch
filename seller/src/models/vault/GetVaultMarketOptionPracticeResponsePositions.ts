export interface GetVaultMarketOptionPracticeResponsePositions {
	contractId: string;
	symbol?: string | null;
	type?: GetVaultMarketOptionPracticeResponsePositionsTypeEnum;
	strikeCents?: number | null;
	expiryDay?: string | null;
	underlying?: string | null;
	qtyMilli: number;
	avgPriceCents: number;
	markCents?: number | null;
	valueCents: number;
	realizedCents: number;
	settledCents?: number | null;
}
export enum GetVaultMarketOptionPracticeResponsePositionsTypeEnum {
	Put = 'put',
	Call = 'call'
}
export function GetVaultMarketOptionPracticeResponsePositionsFromJSON(json: any): GetVaultMarketOptionPracticeResponsePositions {
	return GetVaultMarketOptionPracticeResponsePositionsFromJSONTyped(json, false);
}
export function GetVaultMarketOptionPracticeResponsePositionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionPracticeResponsePositions {
	if (json == null) return json;
	return {
		'contractId': json['contractId'],
		'symbol': json['symbol'] ?? undefined,
		'type': json['type'] ?? undefined,
		'strikeCents': json['strikeCents'] ?? undefined,
		'expiryDay': json['expiryDay'] ?? undefined,
		'underlying': json['underlying'] ?? undefined,
		'qtyMilli': json['qtyMilli'],
		'avgPriceCents': json['avgPriceCents'],
		'markCents': json['markCents'] ?? undefined,
		'valueCents': json['valueCents'],
		'realizedCents': json['realizedCents'],
		'settledCents': json['settledCents'] ?? undefined,
	};
}
export function GetVaultMarketOptionPracticeResponsePositionsToJSON(value?: GetVaultMarketOptionPracticeResponsePositions | null): any {
	if (value == null) return value;
	return {
		'contractId': value.contractId,
		'symbol': value.symbol,
		'type': value.type,
		'strikeCents': value.strikeCents,
		'expiryDay': value.expiryDay,
		'underlying': value.underlying,
		'qtyMilli': value.qtyMilli,
		'avgPriceCents': value.avgPriceCents,
		'markCents': value.markCents,
		'valueCents': value.valueCents,
		'realizedCents': value.realizedCents,
		'settledCents': value.settledCents,
	};
}
