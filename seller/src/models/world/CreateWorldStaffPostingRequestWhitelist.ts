export interface CreateWorldStaffPostingRequestWhitelist {
	mode: CreateWorldStaffPostingRequestWhitelistModeEnum;
	userIds?: Array<string>;
}
export enum CreateWorldStaffPostingRequestWhitelistModeEnum {
	Team = 'team',
	Anyone = 'anyone',
	People = 'people'
}
export function CreateWorldStaffPostingRequestWhitelistFromJSON(json: any): CreateWorldStaffPostingRequestWhitelist {
	return CreateWorldStaffPostingRequestWhitelistFromJSONTyped(json, false);
}
export function CreateWorldStaffPostingRequestWhitelistFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStaffPostingRequestWhitelist {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'userIds': json['userIds'] ?? undefined,
	};
}
export function CreateWorldStaffPostingRequestWhitelistToJSON(value?: CreateWorldStaffPostingRequestWhitelist | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'userIds': value.userIds,
	};
}
