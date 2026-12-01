export interface GetVaultMarketJointByIdResponseGateRights {
	full: string;
	view: string;
	trade: string;
}
export function GetVaultMarketJointByIdResponseGateRightsFromJSON(json: any): GetVaultMarketJointByIdResponseGateRights {
	return GetVaultMarketJointByIdResponseGateRightsFromJSONTyped(json, false);
}
export function GetVaultMarketJointByIdResponseGateRightsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseGateRights {
	if (json == null) return json;
	return {
		'full': json['full'],
		'view': json['view'],
		'trade': json['trade'],
	};
}
export function GetVaultMarketJointByIdResponseGateRightsToJSON(value?: GetVaultMarketJointByIdResponseGateRights | null): any {
	if (value == null) return value;
	return {
		'full': value.full,
		'view': value.view,
		'trade': value.trade,
	};
}
