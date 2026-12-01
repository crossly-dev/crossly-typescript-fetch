export interface CreateBuyerEventRsvpResponseData {
	status: CreateBuyerEventRsvpResponseDataStatusEnum;
}
export enum CreateBuyerEventRsvpResponseDataStatusEnum {
	Going = 'going',
	Interested = 'interested'
}
export function CreateBuyerEventRsvpResponseDataFromJSON(json: any): CreateBuyerEventRsvpResponseData {
	return CreateBuyerEventRsvpResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerEventRsvpResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerEventRsvpResponseData {
	if (json == null) return json;
	return {
		'status': json['status'],
	};
}
export function CreateBuyerEventRsvpResponseDataToJSON(value?: CreateBuyerEventRsvpResponseData | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
	};
}
