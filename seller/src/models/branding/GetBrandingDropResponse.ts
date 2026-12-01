import { ListBrandingDropsItem, ListBrandingDropsItemFromJSON, ListBrandingDropsItemToJSON } from './ListBrandingDropsItem.ts';
export interface GetBrandingDropResponse {
	data: ListBrandingDropsItem;
}
export function GetBrandingDropResponseFromJSON(json: any): GetBrandingDropResponse {
	return GetBrandingDropResponseFromJSONTyped(json, false);
}
export function GetBrandingDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingDropResponse {
	if (json == null) return json;
	return {
		'data': ListBrandingDropsItemFromJSON(json['data']),
	};
}
export function GetBrandingDropResponseToJSON(value?: GetBrandingDropResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListBrandingDropsItemToJSON(value.data),
	};
}
