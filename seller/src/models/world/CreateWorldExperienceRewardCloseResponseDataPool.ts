export interface CreateWorldExperienceRewardCloseResponseDataPool {
	experienceId: string;
	status: CreateWorldExperienceRewardCloseResponseDataPoolStatusEnum;
	balanceCents: number;
	owedCents: number;
	depositedCents: number;
	grantedCents: number;
	refundedCents: number;
	dailyCapCents: number;
	playerDailyCents: number;
	playerDailyGrants: number;
	closedAt?: string | null;
}
export enum CreateWorldExperienceRewardCloseResponseDataPoolStatusEnum {
	Active = 'active',
	Closed = 'closed'
}
export function CreateWorldExperienceRewardCloseResponseDataPoolFromJSON(json: any): CreateWorldExperienceRewardCloseResponseDataPool {
	return CreateWorldExperienceRewardCloseResponseDataPoolFromJSONTyped(json, false);
}
export function CreateWorldExperienceRewardCloseResponseDataPoolFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardCloseResponseDataPool {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'status': json['status'],
		'balanceCents': json['balanceCents'],
		'owedCents': json['owedCents'],
		'depositedCents': json['depositedCents'],
		'grantedCents': json['grantedCents'],
		'refundedCents': json['refundedCents'],
		'dailyCapCents': json['dailyCapCents'],
		'playerDailyCents': json['playerDailyCents'],
		'playerDailyGrants': json['playerDailyGrants'],
		'closedAt': json['closedAt'] ?? undefined,
	};
}
export function CreateWorldExperienceRewardCloseResponseDataPoolToJSON(value?: CreateWorldExperienceRewardCloseResponseDataPool | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'status': value.status,
		'balanceCents': value.balanceCents,
		'owedCents': value.owedCents,
		'depositedCents': value.depositedCents,
		'grantedCents': value.grantedCents,
		'refundedCents': value.refundedCents,
		'dailyCapCents': value.dailyCapCents,
		'playerDailyCents': value.playerDailyCents,
		'playerDailyGrants': value.playerDailyGrants,
		'closedAt': value.closedAt,
	};
}
