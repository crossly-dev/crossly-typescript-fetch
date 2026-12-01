import { CreateBrandingEventCancelResponseData, CreateBrandingEventCancelResponseDataFromJSON, CreateBrandingEventCancelResponseDataToJSON } from './CreateBrandingEventCancelResponseData.ts';
export interface CreateBrandingEventCancelResponse {
	data: CreateBrandingEventCancelResponseData;
}
export function CreateBrandingEventCancelResponseFromJSON(json: any): CreateBrandingEventCancelResponse {
	return CreateBrandingEventCancelResponseFromJSONTyped(json, false);
}
export function CreateBrandingEventCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCancelResponse {
	if (json == null) return json;
	return {
		'data': CreateBrandingEventCancelResponseDataFromJSON(json['data']),
	};
}
export function CreateBrandingEventCancelResponseToJSON(value?: CreateBrandingEventCancelResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBrandingEventCancelResponseDataToJSON(value.data),
	};
}
