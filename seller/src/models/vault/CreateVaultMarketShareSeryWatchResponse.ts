export interface CreateVaultMarketShareSeryWatchResponse {
	dropAt?: string | null;
	earlyOpensAt?: string | null;
	myEarlyOpensAt?: string | null;
	earlyAccessMinutes: number;
	allocationMode: CreateVaultMarketShareSeryWatchResponseAllocationModeEnum;
	allocationText: string;
	perPersonCapShares?: number | null;
	windowEndsAt?: string | null;
	allocatedAt?: string | null;
	lotterySeed?: string | null;
	phase: CreateVaultMarketShareSeryWatchResponsePhaseEnum;
	countdownTo?: string | null;
	countdownLabel?: string | null;
	watchers: number;
	requestedShares?: number | null;
	oversubscribedBps?: number | null;
	notifyMe: boolean;
	onWaitlist: boolean;
	priceNote: string;
}
export enum CreateVaultMarketShareSeryWatchResponseAllocationModeEnum {
	Fcfs = 'fcfs',
	ProRata = 'pro_rata',
	Lottery = 'lottery'
}/**
*/
export enum CreateVaultMarketShareSeryWatchResponsePhaseEnum {
	Open = 'open',
	Closed = 'closed',
	Requests = 'requests',
	EarlyAccess = 'early_access',
	Announced = 'announced'
}
export function CreateVaultMarketShareSeryWatchResponseFromJSON(json: any): CreateVaultMarketShareSeryWatchResponse {
	return CreateVaultMarketShareSeryWatchResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketShareSeryWatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryWatchResponse {
	if (json == null) return json;
	return {
		'dropAt': json['dropAt'] ?? undefined,
		'earlyOpensAt': json['earlyOpensAt'] ?? undefined,
		'myEarlyOpensAt': json['myEarlyOpensAt'] ?? undefined,
		'earlyAccessMinutes': json['earlyAccessMinutes'],
		'allocationMode': json['allocationMode'],
		'allocationText': json['allocationText'],
		'perPersonCapShares': json['perPersonCapShares'] ?? undefined,
		'windowEndsAt': json['windowEndsAt'] ?? undefined,
		'allocatedAt': json['allocatedAt'] ?? undefined,
		'lotterySeed': json['lotterySeed'] ?? undefined,
		'phase': json['phase'],
		'countdownTo': json['countdownTo'] ?? undefined,
		'countdownLabel': json['countdownLabel'] ?? undefined,
		'watchers': json['watchers'],
		'requestedShares': json['requestedShares'] ?? undefined,
		'oversubscribedBps': json['oversubscribedBps'] ?? undefined,
		'notifyMe': json['notifyMe'],
		'onWaitlist': json['onWaitlist'],
		'priceNote': json['priceNote'],
	};
}
export function CreateVaultMarketShareSeryWatchResponseToJSON(value?: CreateVaultMarketShareSeryWatchResponse | null): any {
	if (value == null) return value;
	return {
		'dropAt': value.dropAt,
		'earlyOpensAt': value.earlyOpensAt,
		'myEarlyOpensAt': value.myEarlyOpensAt,
		'earlyAccessMinutes': value.earlyAccessMinutes,
		'allocationMode': value.allocationMode,
		'allocationText': value.allocationText,
		'perPersonCapShares': value.perPersonCapShares,
		'windowEndsAt': value.windowEndsAt,
		'allocatedAt': value.allocatedAt,
		'lotterySeed': value.lotterySeed,
		'phase': value.phase,
		'countdownTo': value.countdownTo,
		'countdownLabel': value.countdownLabel,
		'watchers': value.watchers,
		'requestedShares': value.requestedShares,
		'oversubscribedBps': value.oversubscribedBps,
		'notifyMe': value.notifyMe,
		'onWaitlist': value.onWaitlist,
		'priceNote': value.priceNote,
	};
}
