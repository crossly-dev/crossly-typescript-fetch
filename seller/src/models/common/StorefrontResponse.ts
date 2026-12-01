import { ListStorefrontsItem, ListStorefrontsItemFromJSON, ListStorefrontsItemToJSON } from '../storefront/ListStorefrontsItem.ts';
export interface StorefrontResponse {
	data: ListStorefrontsItem;
}
export function StorefrontResponseFromJSON(json: any): StorefrontResponse {
	return StorefrontResponseFromJSONTyped(json, false);
}
export function StorefrontResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse {
	if (json == null) return json;
	return {
		'data': ListStorefrontsItemFromJSON(json['data']),
	};
}
export function StorefrontResponseToJSON(value?: StorefrontResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListStorefrontsItemToJSON(value.data),
	};
}
