export interface CreateWorldConventionWithdrawRequest {
	username?: string;
	status?: CreateWorldConventionWithdrawRequestStatusEnum;
}
export enum CreateWorldConventionWithdrawRequestStatusEnum {
	Declined = 'declined',
	Withdrawn = 'withdrawn'
}
export function CreateWorldConventionWithdrawRequestFromJSON(json: any): CreateWorldConventionWithdrawRequest {
	return CreateWorldConventionWithdrawRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionWithdrawRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionWithdrawRequest {
	if (json == null) return json;
	return {
		'username': json['username'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function CreateWorldConventionWithdrawRequestToJSON(value?: CreateWorldConventionWithdrawRequest | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'status': value.status,
	};
}
