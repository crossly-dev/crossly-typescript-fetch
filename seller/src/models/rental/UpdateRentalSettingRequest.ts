export interface UpdateRentalSettingRequest {
	defaults?: { [key: string]: any; };
	payoutTiming?: UpdateRentalSettingRequestPayoutTimingEnum;
}
export enum UpdateRentalSettingRequestPayoutTimingEnum {
	Start = 'on_start',
	Return = 'on_return'
}
export function UpdateRentalSettingRequestFromJSON(json: any): UpdateRentalSettingRequest {
	return UpdateRentalSettingRequestFromJSONTyped(json, false);
}
export function UpdateRentalSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRentalSettingRequest {
	if (json == null) return json;
	return {
		'defaults': json['defaults'] ?? undefined,
		'payoutTiming': json['payoutTiming'] ?? undefined,
	};
}
export function UpdateRentalSettingRequestToJSON(value?: UpdateRentalSettingRequest | null): any {
	if (value == null) return value;
	return {
		'defaults': value.defaults,
		'payoutTiming': value.payoutTiming,
	};
}
