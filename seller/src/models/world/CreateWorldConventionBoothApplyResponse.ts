export interface CreateWorldConventionBoothApplyResponse {
	exhibitorId: string;
	status: CreateWorldConventionBoothApplyResponseStatusEnum;
	boothKey?: string | null;
}
export enum CreateWorldConventionBoothApplyResponseStatusEnum {
	Accepted = 'accepted',
	Declined = 'declined',
	Applied = 'applied',
	Withdrawn = 'withdrawn',
	Invited = 'invited'
}
export function CreateWorldConventionBoothApplyResponseFromJSON(json: any): CreateWorldConventionBoothApplyResponse {
	return CreateWorldConventionBoothApplyResponseFromJSONTyped(json, false);
}
export function CreateWorldConventionBoothApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionBoothApplyResponse {
	if (json == null) return json;
	return {
		'exhibitorId': json['exhibitorId'],
		'status': json['status'],
		'boothKey': json['boothKey'] ?? undefined,
	};
}
export function CreateWorldConventionBoothApplyResponseToJSON(value?: CreateWorldConventionBoothApplyResponse | null): any {
	if (value == null) return value;
	return {
		'exhibitorId': value.exhibitorId,
		'status': value.status,
		'boothKey': value.boothKey,
	};
}
