export interface GetPayoutWalletResponseDataOneOf1Schedule {
	interval: GetPayoutWalletResponseDataOneOf1ScheduleIntervalEnum;
	/** Days a charge waits before it becomes available (Stripe's rolling delay). */
	delayDays?: number | null;
	weeklyAnchor?: GetPayoutWalletResponseDataOneOf1ScheduleWeeklyAnchorEnum;
	monthlyAnchor?: number | null;
}
export enum GetPayoutWalletResponseDataOneOf1ScheduleIntervalEnum {
	Daily = 'daily',
	Weekly = 'weekly',
	Manual = 'manual',
	Monthly = 'monthly'
}/**
*/
export enum GetPayoutWalletResponseDataOneOf1ScheduleWeeklyAnchorEnum {
	Monday = 'monday',
	Tuesday = 'tuesday',
	Wednesday = 'wednesday',
	Thursday = 'thursday',
	Friday = 'friday',
	Saturday = 'saturday',
	Sunday = 'sunday'
}
export function GetPayoutWalletResponseDataOneOf1ScheduleFromJSON(json: any): GetPayoutWalletResponseDataOneOf1Schedule {
	return GetPayoutWalletResponseDataOneOf1ScheduleFromJSONTyped(json, false);
}
export function GetPayoutWalletResponseDataOneOf1ScheduleFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponseDataOneOf1Schedule {
	if (json == null) return json;
	return {
		'interval': json['interval'],
		'delayDays': json['delayDays'] ?? undefined,
		'weeklyAnchor': json['weeklyAnchor'] ?? undefined,
		'monthlyAnchor': json['monthlyAnchor'] ?? undefined,
	};
}
export function GetPayoutWalletResponseDataOneOf1ScheduleToJSON(value?: GetPayoutWalletResponseDataOneOf1Schedule | null): any {
	if (value == null) return value;
	return {
		'interval': value.interval,
		'delayDays': value.delayDays,
		'weeklyAnchor': value.weeklyAnchor,
		'monthlyAnchor': value.monthlyAnchor,
	};
}
