export interface UpdatePayoutScheduleRequest {
	interval: UpdatePayoutScheduleRequestIntervalEnum;
	weeklyAnchor?: UpdatePayoutScheduleRequestWeeklyAnchorEnum;
	monthlyAnchor?: number;
}
export enum UpdatePayoutScheduleRequestIntervalEnum {
	Manual = 'manual',
	Daily = 'daily',
	Weekly = 'weekly',
	Monthly = 'monthly'
}/**
*/
export enum UpdatePayoutScheduleRequestWeeklyAnchorEnum {
	Monday = 'monday',
	Tuesday = 'tuesday',
	Wednesday = 'wednesday',
	Thursday = 'thursday',
	Friday = 'friday',
	Saturday = 'saturday',
	Sunday = 'sunday'
}
export function UpdatePayoutScheduleRequestFromJSON(json: any): UpdatePayoutScheduleRequest {
	return UpdatePayoutScheduleRequestFromJSONTyped(json, false);
}
export function UpdatePayoutScheduleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePayoutScheduleRequest {
	if (json == null) return json;
	return {
		'interval': json['interval'],
		'weeklyAnchor': json['weeklyAnchor'] ?? undefined,
		'monthlyAnchor': json['monthlyAnchor'] ?? undefined,
	};
}
export function UpdatePayoutScheduleRequestToJSON(value?: UpdatePayoutScheduleRequest | null): any {
	if (value == null) return value;
	return {
		'interval': value.interval,
		'weeklyAnchor': value.weeklyAnchor,
		'monthlyAnchor': value.monthlyAnchor,
	};
}
