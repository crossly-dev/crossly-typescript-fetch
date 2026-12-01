export interface GetFundingLineResponseDataLine {
	id: string;
	status: string;
	frozenReason?: string | null;
	limitCents: number;
	earnedLimitCents: number;
	stakeBonusCents: number;
	availableCents: number;
	rateBps: number;
	termDays: number;
	limitComputedAt?: string | null;
	createdAt: string;
}
export function GetFundingLineResponseDataLineFromJSON(json: any): GetFundingLineResponseDataLine {
	return GetFundingLineResponseDataLineFromJSONTyped(json, false);
}
export function GetFundingLineResponseDataLineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingLineResponseDataLine {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'frozenReason': json['frozenReason'] ?? undefined,
		'limitCents': json['limitCents'],
		'earnedLimitCents': json['earnedLimitCents'],
		'stakeBonusCents': json['stakeBonusCents'],
		'availableCents': json['availableCents'],
		'rateBps': json['rateBps'],
		'termDays': json['termDays'],
		'limitComputedAt': json['limitComputedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetFundingLineResponseDataLineToJSON(value?: GetFundingLineResponseDataLine | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'frozenReason': value.frozenReason,
		'limitCents': value.limitCents,
		'earnedLimitCents': value.earnedLimitCents,
		'stakeBonusCents': value.stakeBonusCents,
		'availableCents': value.availableCents,
		'rateBps': value.rateBps,
		'termDays': value.termDays,
		'limitComputedAt': value.limitComputedAt,
		'createdAt': value.createdAt,
	};
}
