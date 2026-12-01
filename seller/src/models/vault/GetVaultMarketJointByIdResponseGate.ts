import { GetVaultMarketJointByIdResponseGateLimits, GetVaultMarketJointByIdResponseGateLimitsFromJSON, GetVaultMarketJointByIdResponseGateLimitsToJSON } from './GetVaultMarketJointByIdResponseGateLimits.ts';
import { GetVaultMarketJointByIdResponseGateRights, GetVaultMarketJointByIdResponseGateRightsFromJSON, GetVaultMarketJointByIdResponseGateRightsToJSON } from './GetVaultMarketJointByIdResponseGateRights.ts';
export interface GetVaultMarketJointByIdResponseGate {
	open: boolean;
	missing: Array<string>;
	termsVersion?: string | null;
	terms: Array<string>;
	rights: GetVaultMarketJointByIdResponseGateRights;
	limits: GetVaultMarketJointByIdResponseGateLimits;
}
export function GetVaultMarketJointByIdResponseGateFromJSON(json: any): GetVaultMarketJointByIdResponseGate {
	return GetVaultMarketJointByIdResponseGateFromJSONTyped(json, false);
}
export function GetVaultMarketJointByIdResponseGateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketJointByIdResponseGate {
	if (json == null) return json;
	return {
		'open': json['open'],
		'missing': json['missing'],
		'termsVersion': json['termsVersion'] ?? undefined,
		'terms': json['terms'],
		'rights': GetVaultMarketJointByIdResponseGateRightsFromJSON(json['rights']),
		'limits': GetVaultMarketJointByIdResponseGateLimitsFromJSON(json['limits']),
	};
}
export function GetVaultMarketJointByIdResponseGateToJSON(value?: GetVaultMarketJointByIdResponseGate | null): any {
	if (value == null) return value;
	return {
		'open': value.open,
		'missing': value.missing,
		'termsVersion': value.termsVersion,
		'terms': value.terms,
		'rights': GetVaultMarketJointByIdResponseGateRightsToJSON(value.rights),
		'limits': GetVaultMarketJointByIdResponseGateLimitsToJSON(value.limits),
	};
}
