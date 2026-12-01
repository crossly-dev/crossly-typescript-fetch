export interface GetVaultMarketP2pLoanResponseEvents {
	createdAt: string;
	bookedAt?: string | null;
	id: string;
	kind: GetVaultMarketP2pLoanResponseEventsKindEnum;
	cents: number;
	interestCents: number;
	status: string;
	note?: string | null;
}
export enum GetVaultMarketP2pLoanResponseEventsKindEnum {
	Fund = 'fund',
	Repay = 'repay',
	Refinance = 'refinance'
}
export function GetVaultMarketP2pLoanResponseEventsFromJSON(json: any): GetVaultMarketP2pLoanResponseEvents {
	return GetVaultMarketP2pLoanResponseEventsFromJSONTyped(json, false);
}
export function GetVaultMarketP2pLoanResponseEventsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketP2pLoanResponseEvents {
	if (json == null) return json;
	return {
		'createdAt': json['createdAt'],
		'bookedAt': json['bookedAt'] ?? undefined,
		'id': json['id'],
		'kind': json['kind'],
		'cents': json['cents'],
		'interestCents': json['interestCents'],
		'status': json['status'],
		'note': json['note'] ?? undefined,
	};
}
export function GetVaultMarketP2pLoanResponseEventsToJSON(value?: GetVaultMarketP2pLoanResponseEvents | null): any {
	if (value == null) return value;
	return {
		'createdAt': value.createdAt,
		'bookedAt': value.bookedAt,
		'id': value.id,
		'kind': value.kind,
		'cents': value.cents,
		'interestCents': value.interestCents,
		'status': value.status,
		'note': value.note,
	};
}
