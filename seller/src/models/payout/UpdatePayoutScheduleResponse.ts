import { UpdatePayoutScheduleResponseData, UpdatePayoutScheduleResponseDataFromJSON, UpdatePayoutScheduleResponseDataToJSON } from './UpdatePayoutScheduleResponseData.ts';
export interface UpdatePayoutScheduleResponse {
	data: UpdatePayoutScheduleResponseData;
}
export function UpdatePayoutScheduleResponseFromJSON(json: any): UpdatePayoutScheduleResponse {
	return UpdatePayoutScheduleResponseFromJSONTyped(json, false);
}
export function UpdatePayoutScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePayoutScheduleResponse {
	if (json == null) return json;
	return {
		'data': UpdatePayoutScheduleResponseDataFromJSON(json['data']),
	};
}
export function UpdatePayoutScheduleResponseToJSON(value?: UpdatePayoutScheduleResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdatePayoutScheduleResponseDataToJSON(value.data),
	};
}
