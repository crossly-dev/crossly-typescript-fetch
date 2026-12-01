export interface GetVaultMarketShareMeResponseAutoInvest {
	id: string;
	venue: string;
	practice: boolean;
	targetKind: GetVaultMarketShareMeResponseAutoInvestTargetKindEnum;
	basketId?: string | null;
	targets: Array<{ [key: string]: any; }>;
	amountCents: number;
	every: GetVaultMarketShareMeResponseAutoInvestEveryEnum;
	carryCents: number;
	maxPremiumBps: number;
	rebalance: boolean;
	status: GetVaultMarketShareMeResponseAutoInvestStatusEnum;
	nextRunAt?: string | null;
	lastRunAt?: string | null;
	createdAt: string;
	note: string;
}
export enum GetVaultMarketShareMeResponseAutoInvestTargetKindEnum {
	Series = 'series',
	Basket = 'basket'
}/**
*/
export enum GetVaultMarketShareMeResponseAutoInvestEveryEnum {
	Weekly = 'weekly',
	Monthly = 'monthly'
}/**
*/
export enum GetVaultMarketShareMeResponseAutoInvestStatusEnum {
	Active = 'active',
	Paused = 'paused',
	Cancelled = 'cancelled'
}
export function GetVaultMarketShareMeResponseAutoInvestFromJSON(json: any): GetVaultMarketShareMeResponseAutoInvest {
	return GetVaultMarketShareMeResponseAutoInvestFromJSONTyped(json, false);
}
export function GetVaultMarketShareMeResponseAutoInvestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponseAutoInvest {
	if (json == null) return json;
	return {
		'id': json['id'],
		'venue': json['venue'],
		'practice': json['practice'],
		'targetKind': json['targetKind'],
		'basketId': json['basketId'] ?? undefined,
		'targets': json['targets'],
		'amountCents': json['amountCents'],
		'every': json['every'],
		'carryCents': json['carryCents'],
		'maxPremiumBps': json['maxPremiumBps'],
		'rebalance': json['rebalance'],
		'status': json['status'],
		'nextRunAt': json['nextRunAt'] ?? undefined,
		'lastRunAt': json['lastRunAt'] ?? undefined,
		'createdAt': json['createdAt'],
		'note': json['note'],
	};
}
export function GetVaultMarketShareMeResponseAutoInvestToJSON(value?: GetVaultMarketShareMeResponseAutoInvest | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'venue': value.venue,
		'practice': value.practice,
		'targetKind': value.targetKind,
		'basketId': value.basketId,
		'targets': value.targets,
		'amountCents': value.amountCents,
		'every': value.every,
		'carryCents': value.carryCents,
		'maxPremiumBps': value.maxPremiumBps,
		'rebalance': value.rebalance,
		'status': value.status,
		'nextRunAt': value.nextRunAt,
		'lastRunAt': value.lastRunAt,
		'createdAt': value.createdAt,
		'note': value.note,
	};
}
