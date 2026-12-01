export interface FundingPoolResponseDataPosition {
	shares: string;
	principalBaseUnits: string;
	lockupDays: number;
	lockedUntil?: string | null;
	createdAt: string;
}
export function FundingPoolResponseDataPositionFromJSON(json: any): FundingPoolResponseDataPosition {
	return FundingPoolResponseDataPositionFromJSONTyped(json, false);
}
export function FundingPoolResponseDataPositionFromJSONTyped(json: any, ignoreDiscriminator: boolean): FundingPoolResponseDataPosition {
	if (json == null) return json;
	return {
		'shares': json['shares'],
		'principalBaseUnits': json['principalBaseUnits'],
		'lockupDays': json['lockupDays'],
		'lockedUntil': json['lockedUntil'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function FundingPoolResponseDataPositionToJSON(value?: FundingPoolResponseDataPosition | null): any {
	if (value == null) return value;
	return {
		'shares': value.shares,
		'principalBaseUnits': value.principalBaseUnits,
		'lockupDays': value.lockupDays,
		'lockedUntil': value.lockedUntil,
		'createdAt': value.createdAt,
	};
}
