import { UpdateVaultMarketPartnerMeResponseProfile, UpdateVaultMarketPartnerMeResponseProfileFromJSON, UpdateVaultMarketPartnerMeResponseProfileToJSON } from './UpdateVaultMarketPartnerMeResponseProfile.ts';
export interface UpdateVaultMarketPartnerMeResponse {
	profile: UpdateVaultMarketPartnerMeResponseProfile;
}
export function UpdateVaultMarketPartnerMeResponseFromJSON(json: any): UpdateVaultMarketPartnerMeResponse {
	return UpdateVaultMarketPartnerMeResponseFromJSONTyped(json, false);
}
export function UpdateVaultMarketPartnerMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPartnerMeResponse {
	if (json == null) return json;
	return {
		'profile': UpdateVaultMarketPartnerMeResponseProfileFromJSON(json['profile']),
	};
}
export function UpdateVaultMarketPartnerMeResponseToJSON(value?: UpdateVaultMarketPartnerMeResponse | null): any {
	if (value == null) return value;
	return {
		'profile': UpdateVaultMarketPartnerMeResponseProfileToJSON(value.profile),
	};
}
