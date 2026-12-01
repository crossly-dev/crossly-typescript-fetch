export interface CreateWorldConventionSellerDecideRequest {
	exhibitorId: string;
	decision: CreateWorldConventionSellerDecideRequestDecisionEnum;
}
export enum CreateWorldConventionSellerDecideRequestDecisionEnum {
	Decline = 'decline',
	Approve = 'approve'
}
export function CreateWorldConventionSellerDecideRequestFromJSON(json: any): CreateWorldConventionSellerDecideRequest {
	return CreateWorldConventionSellerDecideRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionSellerDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionSellerDecideRequest {
	if (json == null) return json;
	return {
		'exhibitorId': json['exhibitorId'],
		'decision': json['decision'],
	};
}
export function CreateWorldConventionSellerDecideRequestToJSON(value?: CreateWorldConventionSellerDecideRequest | null): any {
	if (value == null) return value;
	return {
		'exhibitorId': value.exhibitorId,
		'decision': value.decision,
	};
}
