import { GetShowroomBillingResponseData, GetShowroomBillingResponseDataFromJSON, GetShowroomBillingResponseDataToJSON } from './GetShowroomBillingResponseData.ts';
export interface GetShowroomBillingResponse {
	data: GetShowroomBillingResponseData;
}
export function GetShowroomBillingResponseFromJSON(json: any): GetShowroomBillingResponse {
	return GetShowroomBillingResponseFromJSONTyped(json, false);
}
export function GetShowroomBillingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomBillingResponse {
	if (json == null) return json;
	return {
		'data': GetShowroomBillingResponseDataFromJSON(json['data']),
	};
}
export function GetShowroomBillingResponseToJSON(value?: GetShowroomBillingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetShowroomBillingResponseDataToJSON(value.data),
	};
}
