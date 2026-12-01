export interface GetVaultMarketTodResponseClaims {
	id: string;
	status: GetVaultMarketTodResponseClaimsStatusEnum;
	label: string;
	beneficiaryName: string;
	createdAt: string;
	submittedAt?: string | null;
	waitEndsAt?: string | null;
}
export enum GetVaultMarketTodResponseClaimsStatusEnum {
	Draft = 'draft',
	Submitted = 'submitted',
	Rejected = 'rejected',
	Withdrawn = 'withdrawn',
	Released = 'released',
	Waiting = 'waiting',
	NeedsInfo = 'needs_info',
	PartlyReleased = 'partly_released',
	Objected = 'objected'
}
export function GetVaultMarketTodResponseClaimsFromJSON(json: any): GetVaultMarketTodResponseClaims {
	return GetVaultMarketTodResponseClaimsFromJSONTyped(json, false);
}
export function GetVaultMarketTodResponseClaimsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTodResponseClaims {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'label': json['label'],
		'beneficiaryName': json['beneficiaryName'],
		'createdAt': json['createdAt'],
		'submittedAt': json['submittedAt'] ?? undefined,
		'waitEndsAt': json['waitEndsAt'] ?? undefined,
	};
}
export function GetVaultMarketTodResponseClaimsToJSON(value?: GetVaultMarketTodResponseClaims | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'label': value.label,
		'beneficiaryName': value.beneficiaryName,
		'createdAt': value.createdAt,
		'submittedAt': value.submittedAt,
		'waitEndsAt': value.waitEndsAt,
	};
}
