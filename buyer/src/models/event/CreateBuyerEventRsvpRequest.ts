export interface CreateBuyerEventRsvpRequest {
	status?: CreateBuyerEventRsvpRequestStatusEnum;
}
export enum CreateBuyerEventRsvpRequestStatusEnum {
	Going = 'going',
	Interested = 'interested'
}
export function CreateBuyerEventRsvpRequestFromJSON(json: any): CreateBuyerEventRsvpRequest {
	return CreateBuyerEventRsvpRequestFromJSONTyped(json, false);
}
export function CreateBuyerEventRsvpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerEventRsvpRequest {
	if (json == null) return json;
	return {
		'status': json['status'] ?? undefined,
	};
}
export function CreateBuyerEventRsvpRequestToJSON(value?: CreateBuyerEventRsvpRequest | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
	};
}
