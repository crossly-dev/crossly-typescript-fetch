export interface UpdateWorldSpaceRequest {
	name?: string;
	about?: string;
	membership?: UpdateWorldSpaceRequestMembershipEnum;
}
export enum UpdateWorldSpaceRequestMembershipEnum {
	Open = 'open',
	Request = 'request',
	Invite = 'invite'
}
export function UpdateWorldSpaceRequestFromJSON(json: any): UpdateWorldSpaceRequest {
	return UpdateWorldSpaceRequestFromJSONTyped(json, false);
}
export function UpdateWorldSpaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldSpaceRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'about': json['about'] ?? undefined,
		'membership': json['membership'] ?? undefined,
	};
}
export function UpdateWorldSpaceRequestToJSON(value?: UpdateWorldSpaceRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'about': value.about,
		'membership': value.membership,
	};
}
