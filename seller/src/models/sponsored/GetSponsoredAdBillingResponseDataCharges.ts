export interface GetSponsoredAdBillingResponseDataCharges {
	id: string;
	status: GetSponsoredAdBillingResponseDataChargesStatusEnum;
	requestedCents: number;
	chargedCents: number;
	writtenOffCents: number;
	baseUnits?: string | null;
	grantedBaseUnits?: string | null;
	earnedBaseUnits?: string | null;
	centsPerToken?: number | null;
	error?: string | null;
	createdAt: string;
	settledAt?: string | null;
}
export enum GetSponsoredAdBillingResponseDataChargesStatusEnum {
	Partial = 'partial',
	Pending = 'pending',
	Failed = 'failed',
	Paid = 'paid'
}
export function GetSponsoredAdBillingResponseDataChargesFromJSON(json: any): GetSponsoredAdBillingResponseDataCharges {
	return GetSponsoredAdBillingResponseDataChargesFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataChargesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataCharges {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'requestedCents': json['requestedCents'],
		'chargedCents': json['chargedCents'],
		'writtenOffCents': json['writtenOffCents'],
		'baseUnits': json['baseUnits'] ?? undefined,
		'grantedBaseUnits': json['grantedBaseUnits'] ?? undefined,
		'earnedBaseUnits': json['earnedBaseUnits'] ?? undefined,
		'centsPerToken': json['centsPerToken'] ?? undefined,
		'error': json['error'] ?? undefined,
		'createdAt': json['createdAt'],
		'settledAt': json['settledAt'] ?? undefined,
	};
}
export function GetSponsoredAdBillingResponseDataChargesToJSON(value?: GetSponsoredAdBillingResponseDataCharges | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'requestedCents': value.requestedCents,
		'chargedCents': value.chargedCents,
		'writtenOffCents': value.writtenOffCents,
		'baseUnits': value.baseUnits,
		'grantedBaseUnits': value.grantedBaseUnits,
		'earnedBaseUnits': value.earnedBaseUnits,
		'centsPerToken': value.centsPerToken,
		'error': value.error,
		'createdAt': value.createdAt,
		'settledAt': value.settledAt,
	};
}
