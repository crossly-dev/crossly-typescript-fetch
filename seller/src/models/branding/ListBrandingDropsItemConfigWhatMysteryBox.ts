export interface ListBrandingDropsItemConfigWhatMysteryBox {
	poolListingIds: Array<string>;
	revealAt?: string | null;
}
export function ListBrandingDropsItemConfigWhatMysteryBoxFromJSON(json: any): ListBrandingDropsItemConfigWhatMysteryBox {
	return ListBrandingDropsItemConfigWhatMysteryBoxFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigWhatMysteryBoxFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhatMysteryBox {
	if (json == null) return json;
	return {
		'poolListingIds': json['poolListingIds'],
		'revealAt': json['revealAt'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigWhatMysteryBoxToJSON(value?: ListBrandingDropsItemConfigWhatMysteryBox | null): any {
	if (value == null) return value;
	return {
		'poolListingIds': value.poolListingIds,
		'revealAt': value.revealAt,
	};
}
