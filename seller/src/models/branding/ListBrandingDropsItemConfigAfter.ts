export interface ListBrandingDropsItemConfigAfter {
	exportBuyers: boolean;
}
export function ListBrandingDropsItemConfigAfterFromJSON(json: any): ListBrandingDropsItemConfigAfter {
	return ListBrandingDropsItemConfigAfterFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigAfterFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigAfter {
	if (json == null) return json;
	return {
		'exportBuyers': json['exportBuyers'],
	};
}
export function ListBrandingDropsItemConfigAfterToJSON(value?: ListBrandingDropsItemConfigAfter | null): any {
	if (value == null) return value;
	return {
		'exportBuyers': value.exportBuyers,
	};
}
