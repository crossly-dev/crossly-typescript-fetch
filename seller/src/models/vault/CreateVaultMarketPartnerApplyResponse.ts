import { CreateVaultMarketPartnerApplyResponsePartner, CreateVaultMarketPartnerApplyResponsePartnerFromJSON, CreateVaultMarketPartnerApplyResponsePartnerToJSON } from './CreateVaultMarketPartnerApplyResponsePartner.ts';
export interface CreateVaultMarketPartnerApplyResponse {
	partner: CreateVaultMarketPartnerApplyResponsePartner;
}
export function CreateVaultMarketPartnerApplyResponseFromJSON(json: any): CreateVaultMarketPartnerApplyResponse {
	return CreateVaultMarketPartnerApplyResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPartnerApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPartnerApplyResponse {
	if (json == null) return json;
	return {
		'partner': CreateVaultMarketPartnerApplyResponsePartnerFromJSON(json['partner']),
	};
}
export function CreateVaultMarketPartnerApplyResponseToJSON(value?: CreateVaultMarketPartnerApplyResponse | null): any {
	if (value == null) return value;
	return {
		'partner': CreateVaultMarketPartnerApplyResponsePartnerToJSON(value.partner),
	};
}
