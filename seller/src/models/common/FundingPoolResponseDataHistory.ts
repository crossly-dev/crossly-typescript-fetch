export interface FundingPoolResponseDataHistory {
	id: string;
	kind: FundingPoolResponseDataHistoryKindEnum;
	deltaBaseUnits: string;
	memo?: string | null;
	createdAt: string;
}
export enum FundingPoolResponseDataHistoryKindEnum {
	TreasuryAllocation = 'treasury_allocation',
	DaoAllocation = 'dao_allocation',
	AllocationRelease = 'allocation_release',
	DrawOut = 'draw_out',
	StakerDeposit = 'staker_deposit',
	StakerWithdrawal = 'staker_withdrawal',
	RepaymentIn = 'repayment_in',
	InterestIn = 'interest_in',
	DefaultLoss = 'default_loss'
}
export function FundingPoolResponseDataHistoryFromJSON(json: any): FundingPoolResponseDataHistory {
	return FundingPoolResponseDataHistoryFromJSONTyped(json, false);
}
export function FundingPoolResponseDataHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseDataHistory {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'deltaBaseUnits': json['deltaBaseUnits'],
		'memo': json['memo'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function FundingPoolResponseDataHistoryToJSON(value?: FundingPoolResponseDataHistory | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'deltaBaseUnits': value.deltaBaseUnits,
		'memo': value.memo,
		'createdAt': value.createdAt,
	};
}
