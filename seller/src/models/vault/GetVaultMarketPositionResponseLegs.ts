export interface GetVaultMarketPositionResponseLegs {
	id: string;
	side: GetVaultMarketPositionResponseLegsSideEnum;
	status: GetVaultMarketPositionResponseLegsStatusEnum;
	priceCents?: number | null;
	proceedsCents?: number | null;
	poolLoanCents: number;
	filledAt?: string | null;
	movedToPositionId?: string | null;
}
export enum GetVaultMarketPositionResponseLegsSideEnum {
	Ask = 'ask',
	Bid = 'bid'
}/**
*/
export enum GetVaultMarketPositionResponseLegsStatusEnum {
	Cancelled = 'cancelled',
	Filled = 'filled',
	Working = 'working',
	Busted = 'busted'
}
export function GetVaultMarketPositionResponseLegsFromJSON(json: any): GetVaultMarketPositionResponseLegs {
	return GetVaultMarketPositionResponseLegsFromJSONTyped(json, false);
}
export function GetVaultMarketPositionResponseLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionResponseLegs {
	if (json == null) return json;
	return {
		'id': json['id'],
		'side': json['side'],
		'status': json['status'],
		'priceCents': json['priceCents'] ?? undefined,
		'proceedsCents': json['proceedsCents'] ?? undefined,
		'poolLoanCents': json['poolLoanCents'],
		'filledAt': json['filledAt'] ?? undefined,
		'movedToPositionId': json['movedToPositionId'] ?? undefined,
	};
}
export function GetVaultMarketPositionResponseLegsToJSON(value?: GetVaultMarketPositionResponseLegs | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'side': value.side,
		'status': value.status,
		'priceCents': value.priceCents,
		'proceedsCents': value.proceedsCents,
		'poolLoanCents': value.poolLoanCents,
		'filledAt': value.filledAt,
		'movedToPositionId': value.movedToPositionId,
	};
}
