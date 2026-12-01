export interface CreatePromoRuleStatusRequest {
	status: CreatePromoRuleStatusRequestStatusEnum;
}
export enum CreatePromoRuleStatusRequestStatusEnum {
	Active = 'active',
	Paused = 'paused',
	Archived = 'archived'
}
export function CreatePromoRuleStatusRequestFromJSON(json: any): CreatePromoRuleStatusRequest {
	return CreatePromoRuleStatusRequestFromJSONTyped(json, false);
}
export function CreatePromoRuleStatusRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleStatusRequest {
	if (json == null) return json;
	return {
		'status': json['status'],
	};
}
export function CreatePromoRuleStatusRequestToJSON(value?: CreatePromoRuleStatusRequest | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
	};
}
