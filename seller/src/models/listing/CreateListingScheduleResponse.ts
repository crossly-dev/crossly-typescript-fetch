import { CreateListingScheduleResponseData, CreateListingScheduleResponseDataFromJSON, CreateListingScheduleResponseDataToJSON } from './CreateListingScheduleResponseData.ts';
export interface CreateListingScheduleResponse {
	data: CreateListingScheduleResponseData;
}
export function CreateListingScheduleResponseFromJSON(json: any): CreateListingScheduleResponse {
	return CreateListingScheduleResponseFromJSONTyped(json, false);
}
export function CreateListingScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingScheduleResponse {
	if (json == null) return json;
	return {
		'data': CreateListingScheduleResponseDataFromJSON(json['data']),
	};
}
export function CreateListingScheduleResponseToJSON(value?: CreateListingScheduleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingScheduleResponseDataToJSON(value.data),
	};
}
