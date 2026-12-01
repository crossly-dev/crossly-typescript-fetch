export interface GetVaultMarketJointByIdResponseMe {
	rights: string;
	termsCurrent: boolean;
	canTrade: boolean;
	canManage: boolean;
}
export function GetVaultMarketJointByIdResponseMeFromJSON(json: any): GetVaultMarketJointByIdResponseMe {
	return GetVaultMarketJointByIdResponseMeFromJSONTyped(json, false);
}
export function GetVaultMarketJointByIdResponseMeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseMe {
	if (json == null) return json;
	return {
		'rights': json['rights'],
		'termsCurrent': json['termsCurrent'],
		'canTrade': json['canTrade'],
		'canManage': json['canManage'],
	};
}
export function GetVaultMarketJointByIdResponseMeToJSON(value?: GetVaultMarketJointByIdResponseMe | null): any {
	if (value == null) return value;
	return {
		'rights': value.rights,
		'termsCurrent': value.termsCurrent,
		'canTrade': value.canTrade,
		'canManage': value.canManage,
	};
}
