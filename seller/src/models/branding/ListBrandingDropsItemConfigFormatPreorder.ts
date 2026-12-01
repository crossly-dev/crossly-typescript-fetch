export interface ListBrandingDropsItemConfigFormatPreorder {
	shipBy: string;
	depositBps?: number | null;
}
export function ListBrandingDropsItemConfigFormatPreorderFromJSON(json: any): ListBrandingDropsItemConfigFormatPreorder {
	return ListBrandingDropsItemConfigFormatPreorderFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigFormatPreorderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigFormatPreorder {
	if (json == null) return json;
	return {
		'shipBy': json['shipBy'],
		'depositBps': json['depositBps'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigFormatPreorderToJSON(value?: ListBrandingDropsItemConfigFormatPreorder | null): any {
	if (value == null) return value;
	return {
		'shipBy': value.shipBy,
		'depositBps': value.depositBps,
	};
}
