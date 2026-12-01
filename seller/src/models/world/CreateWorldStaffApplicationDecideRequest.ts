export interface CreateWorldStaffApplicationDecideRequest {
	decision: CreateWorldStaffApplicationDecideRequestDecisionEnum;
}
export enum CreateWorldStaffApplicationDecideRequestDecisionEnum {
	Accept = 'accept',
	Decline = 'decline'
}
export function CreateWorldStaffApplicationDecideRequestFromJSON(json: any): CreateWorldStaffApplicationDecideRequest {
	return CreateWorldStaffApplicationDecideRequestFromJSONTyped(json, false);
}
export function CreateWorldStaffApplicationDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffApplicationDecideRequest {
	if (json == null) return json;
	return {
		'decision': json['decision'],
	};
}
export function CreateWorldStaffApplicationDecideRequestToJSON(value?: CreateWorldStaffApplicationDecideRequest | null): any {
	if (value == null) return value;
	return {
		'decision': value.decision,
	};
}
