import { GetPayoutWalletResponseDataOneOf1Schedule, GetPayoutWalletResponseDataOneOf1ScheduleFromJSON, GetPayoutWalletResponseDataOneOf1ScheduleToJSON } from './GetPayoutWalletResponseDataOneOf1Schedule.ts';
export interface UpdatePayoutScheduleResponseData {
	schedule: GetPayoutWalletResponseDataOneOf1Schedule;
}
export function UpdatePayoutScheduleResponseDataFromJSON(json: any): UpdatePayoutScheduleResponseData {
	return UpdatePayoutScheduleResponseDataFromJSONTyped(json, false);
}
export function UpdatePayoutScheduleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePayoutScheduleResponseData {
	if (json == null) return json;
	return {
		'schedule': GetPayoutWalletResponseDataOneOf1ScheduleFromJSON(json['schedule']),
	};
}
export function UpdatePayoutScheduleResponseDataToJSON(value?: UpdatePayoutScheduleResponseData | null): any {
	if (value == null) return value;
	return {
		'schedule': GetPayoutWalletResponseDataOneOf1ScheduleToJSON(value.schedule),
	};
}
