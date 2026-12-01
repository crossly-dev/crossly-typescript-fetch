import { CreateBuyerEventRsvpResponseData, CreateBuyerEventRsvpResponseDataFromJSON, CreateBuyerEventRsvpResponseDataToJSON } from './CreateBuyerEventRsvpResponseData.ts';
export interface CreateBuyerEventRsvpResponse {
	data: CreateBuyerEventRsvpResponseData;
}
export function CreateBuyerEventRsvpResponseFromJSON(json: any): CreateBuyerEventRsvpResponse {
	return CreateBuyerEventRsvpResponseFromJSONTyped(json, false);
}
export function CreateBuyerEventRsvpResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerEventRsvpResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerEventRsvpResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerEventRsvpResponseToJSON(value?: CreateBuyerEventRsvpResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerEventRsvpResponseDataToJSON(value.data),
	};
}
