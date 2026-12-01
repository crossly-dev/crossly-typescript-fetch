export interface UpdateVaultMarketPartnerMeResponseProfile {
	postalCode?: string | null;
	hours?: { [key: string]: any; } | null;
	services: Array<string>;
	listed: boolean;
}
export function UpdateVaultMarketPartnerMeResponseProfileFromJSON(json: any): UpdateVaultMarketPartnerMeResponseProfile {
	return UpdateVaultMarketPartnerMeResponseProfileFromJSONTyped(json, false);
}
export function UpdateVaultMarketPartnerMeResponseProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPartnerMeResponseProfile {
	if (json == null) return json;
	return {
		'postalCode': json['postalCode'] ?? undefined,
		'hours': json['hours'] ?? undefined,
		'services': json['services'],
		'listed': json['listed'],
	};
}
export function UpdateVaultMarketPartnerMeResponseProfileToJSON(value?: UpdateVaultMarketPartnerMeResponseProfile | null): any {
	if (value == null) return value;
	return {
		'postalCode': value.postalCode,
		'hours': value.hours,
		'services': value.services,
		'listed': value.listed,
	};
}
