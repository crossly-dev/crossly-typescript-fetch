export interface GetVaultMarketJointByIdResponseGateLimits {
	maxMembers: number;
	minActive: number;
	inviteDays: number;
	maxUnits: number;
}
export function GetVaultMarketJointByIdResponseGateLimitsFromJSON(json: any): GetVaultMarketJointByIdResponseGateLimits {
	return GetVaultMarketJointByIdResponseGateLimitsFromJSONTyped(json, false);
}
export function GetVaultMarketJointByIdResponseGateLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseGateLimits {
	if (json == null) return json;
	return {
		'maxMembers': json['maxMembers'],
		'minActive': json['minActive'],
		'inviteDays': json['inviteDays'],
		'maxUnits': json['maxUnits'],
	};
}
export function GetVaultMarketJointByIdResponseGateLimitsToJSON(value?: GetVaultMarketJointByIdResponseGateLimits | null): any {
	if (value == null) return value;
	return {
		'maxMembers': value.maxMembers,
		'minActive': value.minActive,
		'inviteDays': value.inviteDays,
		'maxUnits': value.maxUnits,
	};
}
