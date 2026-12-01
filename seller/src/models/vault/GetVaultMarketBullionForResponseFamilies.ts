export interface GetVaultMarketBullionForResponseFamilies {
	slug: string;
	label: string;
	mint?: string | null;
}
export function GetVaultMarketBullionForResponseFamiliesFromJSON(json: any): GetVaultMarketBullionForResponseFamilies {
	return GetVaultMarketBullionForResponseFamiliesFromJSONTyped(json, false);
}
export function GetVaultMarketBullionForResponseFamiliesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketBullionForResponseFamilies {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'label': json['label'],
		'mint': json['mint'] ?? undefined,
	};
}
export function GetVaultMarketBullionForResponseFamiliesToJSON(value?: GetVaultMarketBullionForResponseFamilies | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'label': value.label,
		'mint': value.mint,
	};
}
