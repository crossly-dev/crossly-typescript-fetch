import { GetVaultMarketCreditResponseEvents, GetVaultMarketCreditResponseEventsFromJSON, GetVaultMarketCreditResponseEventsToJSON } from './GetVaultMarketCreditResponseEvents.ts';
import { GetVaultMarketCreditResponseUnits, GetVaultMarketCreditResponseUnitsFromJSON, GetVaultMarketCreditResponseUnitsToJSON } from './GetVaultMarketCreditResponseUnits.ts';
export interface GetVaultMarketCreditResponse {
	events: Array<GetVaultMarketCreditResponseEvents>;
	id: string;
	kind: GetVaultMarketCreditResponseKindEnum;
	status: string;
	closeReason?: string | null;
	principalCents: number;
	outstandingCents: number;
	interestAccruedCents: number;
	interestPaidCents: number;
	owedCents: number;
	aprBps?: number | null;
	poolAprBps?: number | null;
	memberDiscountBps: number;
	collateralCents: number;
	ltvBps: number;
	maxLtvBps: number;
	liquidationLtvBps: number;
	/** Below this collateral value the loan is called. */
	liquidationAtCents?: number | null;
	calledAt?: string | null;
	callReason?: string | null;
	sellFromAt?: string | null;
	interestFreeUntil?: string | null;
	dueAt?: string | null;
	shortfallCents: number;
	/** A loss recognised while a sell-off rests on its floor unsold (0 otherwise). */
	writedownCents: number;
	openedAt?: string | null;
	closedAt?: string | null;
	createdAt: string;
	units: Array<GetVaultMarketCreditResponseUnits>;
}
export enum GetVaultMarketCreditResponseKindEnum {
	Loan = 'loan',
	Advance = 'advance'
}
export function GetVaultMarketCreditResponseFromJSON(json: any): GetVaultMarketCreditResponse {
	return GetVaultMarketCreditResponseFromJSONTyped(json, false);
}
export function GetVaultMarketCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCreditResponse {
	if (json == null) return json;
	return {
		'events': ((json['events'] as Array<any>).map(GetVaultMarketCreditResponseEventsFromJSON)),
		'id': json['id'],
		'kind': json['kind'],
		'status': json['status'],
		'closeReason': json['closeReason'] ?? undefined,
		'principalCents': json['principalCents'],
		'outstandingCents': json['outstandingCents'],
		'interestAccruedCents': json['interestAccruedCents'],
		'interestPaidCents': json['interestPaidCents'],
		'owedCents': json['owedCents'],
		'aprBps': json['aprBps'] ?? undefined,
		'poolAprBps': json['poolAprBps'] ?? undefined,
		'memberDiscountBps': json['memberDiscountBps'],
		'collateralCents': json['collateralCents'],
		'ltvBps': json['ltvBps'],
		'maxLtvBps': json['maxLtvBps'],
		'liquidationLtvBps': json['liquidationLtvBps'],
		'liquidationAtCents': json['liquidationAtCents'] ?? undefined,
		'calledAt': json['calledAt'] ?? undefined,
		'callReason': json['callReason'] ?? undefined,
		'sellFromAt': json['sellFromAt'] ?? undefined,
		'interestFreeUntil': json['interestFreeUntil'] ?? undefined,
		'dueAt': json['dueAt'] ?? undefined,
		'shortfallCents': json['shortfallCents'],
		'writedownCents': json['writedownCents'],
		'openedAt': json['openedAt'] ?? undefined,
		'closedAt': json['closedAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'units': ((json['units'] as Array<any>).map(GetVaultMarketCreditResponseUnitsFromJSON)),
	};
}
export function GetVaultMarketCreditResponseToJSON(value?: GetVaultMarketCreditResponse | null): any {
	if (value == null) return value;
	return {
		'events': ((value.events as Array<any>).map(GetVaultMarketCreditResponseEventsToJSON)),
		'id': value.id,
		'kind': value.kind,
		'status': value.status,
		'closeReason': value.closeReason,
		'principalCents': value.principalCents,
		'outstandingCents': value.outstandingCents,
		'interestAccruedCents': value.interestAccruedCents,
		'interestPaidCents': value.interestPaidCents,
		'owedCents': value.owedCents,
		'aprBps': value.aprBps,
		'poolAprBps': value.poolAprBps,
		'memberDiscountBps': value.memberDiscountBps,
		'collateralCents': value.collateralCents,
		'ltvBps': value.ltvBps,
		'maxLtvBps': value.maxLtvBps,
		'liquidationLtvBps': value.liquidationLtvBps,
		'liquidationAtCents': value.liquidationAtCents,
		'calledAt': value.calledAt,
		'callReason': value.callReason,
		'sellFromAt': value.sellFromAt,
		'interestFreeUntil': value.interestFreeUntil,
		'dueAt': value.dueAt,
		'shortfallCents': value.shortfallCents,
		'writedownCents': value.writedownCents,
		'openedAt': value.openedAt,
		'closedAt': value.closedAt,
		'createdAt': value.createdAt,
		'units': ((value.units as Array<any>).map(GetVaultMarketCreditResponseUnitsToJSON)),
	};
}
