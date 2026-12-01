export interface GetRentalSettingResponseDataDefaultsExtensions {
	allowed: boolean;
	perDayCents?: number | null;
	autoApprove: boolean;
}
export function GetRentalSettingResponseDataDefaultsExtensionsFromJSON(json: any): GetRentalSettingResponseDataDefaultsExtensions {
	return GetRentalSettingResponseDataDefaultsExtensionsFromJSONTyped(json, false);
}
export function GetRentalSettingResponseDataDefaultsExtensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaultsExtensions {
	if (json == null) return json;
	return {
		'allowed': json['allowed'],
		'perDayCents': json['perDayCents'] ?? undefined,
		'autoApprove': json['autoApprove'],
	};
}
export function GetRentalSettingResponseDataDefaultsExtensionsToJSON(value?: GetRentalSettingResponseDataDefaultsExtensions | null): any {
	if (value == null) return value;
	return {
		'allowed': value.allowed,
		'perDayCents': value.perDayCents,
		'autoApprove': value.autoApprove,
	};
}
