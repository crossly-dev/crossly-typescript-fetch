export interface GetCosmDesignerTermResponseDataPolicy {
	version: number;
	resaleAllowed: boolean;
	maxResaleBaseUnits?: string | null;
	minResaleBaseUnits?: string | null;
	secondaryRoyaltyBps: number;
	chainEnforceable: boolean;
	frozen: boolean;
}
export function GetCosmDesignerTermResponseDataPolicyFromJSON(json: any): GetCosmDesignerTermResponseDataPolicy {
	return GetCosmDesignerTermResponseDataPolicyFromJSONTyped(json, false);
}
export function GetCosmDesignerTermResponseDataPolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerTermResponseDataPolicy {
	if (json == null) return json;
	return {
		'version': json['version'],
		'resaleAllowed': json['resaleAllowed'],
		'maxResaleBaseUnits': json['maxResaleBaseUnits'] ?? undefined,
		'minResaleBaseUnits': json['minResaleBaseUnits'] ?? undefined,
		'secondaryRoyaltyBps': json['secondaryRoyaltyBps'],
		'chainEnforceable': json['chainEnforceable'],
		'frozen': json['frozen'],
	};
}
export function GetCosmDesignerTermResponseDataPolicyToJSON(value?: GetCosmDesignerTermResponseDataPolicy | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'resaleAllowed': value.resaleAllowed,
		'maxResaleBaseUnits': value.maxResaleBaseUnits,
		'minResaleBaseUnits': value.minResaleBaseUnits,
		'secondaryRoyaltyBps': value.secondaryRoyaltyBps,
		'chainEnforceable': value.chainEnforceable,
		'frozen': value.frozen,
	};
}
