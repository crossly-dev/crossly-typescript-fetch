import { CreateListingUnscheduleResponseData, CreateListingUnscheduleResponseDataFromJSON, CreateListingUnscheduleResponseDataToJSON } from './CreateListingUnscheduleResponseData.ts';
export interface CreateListingUnscheduleResponse {
	data: CreateListingUnscheduleResponseData;
}
export function CreateListingUnscheduleResponseFromJSON(json: any): CreateListingUnscheduleResponse {
	return CreateListingUnscheduleResponseFromJSONTyped(json, false);
}
export function CreateListingUnscheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingUnscheduleResponse {
	if (json == null) return json;
	return {
		'data': CreateListingUnscheduleResponseDataFromJSON(json['data']),
	};
}
export function CreateListingUnscheduleResponseToJSON(value?: CreateListingUnscheduleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingUnscheduleResponseDataToJSON(value.data),
	};
}
