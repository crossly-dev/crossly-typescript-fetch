export interface FundingPoolResponseDataUnstakeRequests {
	id: string;
	shares: string;
	status: FundingPoolResponseDataUnstakeRequestsStatusEnum;
	requestedAt: string;
	paidBaseUnits?: string | null;
	paidAt?: string | null;
}
export enum FundingPoolResponseDataUnstakeRequestsStatusEnum {
	Cancelled = 'cancelled',
	Queued = 'queued',
	Paid = 'paid'
}
export function FundingPoolResponseDataUnstakeRequestsFromJSON(json: any): FundingPoolResponseDataUnstakeRequests {
	return FundingPoolResponseDataUnstakeRequestsFromJSONTyped(json, false);
}
export function FundingPoolResponseDataUnstakeRequestsFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseDataUnstakeRequests {
	if (json == null) return json;
	return {
		'id': json['id'],
		'shares': json['shares'],
		'status': json['status'],
		'requestedAt': json['requestedAt'],
		'paidBaseUnits': json['paidBaseUnits'] ?? undefined,
		'paidAt': json['paidAt'] ?? undefined,
	};
}
export function FundingPoolResponseDataUnstakeRequestsToJSON(value?: FundingPoolResponseDataUnstakeRequests | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'shares': value.shares,
		'status': value.status,
		'requestedAt': value.requestedAt,
		'paidBaseUnits': value.paidBaseUnits,
		'paidAt': value.paidAt,
	};
}
