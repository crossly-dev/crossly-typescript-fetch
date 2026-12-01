export interface ListBrandingDropsItemConfigWhatBundle {
	listingIds: Array<string>;
	priceCents: number;
}
export function ListBrandingDropsItemConfigWhatBundleFromJSON(json: any): ListBrandingDropsItemConfigWhatBundle {
	return ListBrandingDropsItemConfigWhatBundleFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigWhatBundleFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhatBundle {
	if (json == null) return json;
	return {
		'listingIds': json['listingIds'],
		'priceCents': json['priceCents'],
	};
}
export function ListBrandingDropsItemConfigWhatBundleToJSON(value?: ListBrandingDropsItemConfigWhatBundle | null): any {
	if (value == null) return value;
	return {
		'listingIds': value.listingIds,
		'priceCents': value.priceCents,
	};
}
