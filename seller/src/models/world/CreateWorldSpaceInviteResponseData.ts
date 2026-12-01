export interface CreateWorldSpaceInviteResponseData {
	invited: string;
}
export function CreateWorldSpaceInviteResponseDataFromJSON(json: any): CreateWorldSpaceInviteResponseData {
	return CreateWorldSpaceInviteResponseDataFromJSONTyped(json, false);
}
export function CreateWorldSpaceInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceInviteResponseData {
	if (json == null) return json;
	return {
		'invited': json['invited'],
	};
}
export function CreateWorldSpaceInviteResponseDataToJSON(value?: CreateWorldSpaceInviteResponseData | null): any {
	if (value == null) return value;
	return {
		'invited': value.invited,
	};
}
