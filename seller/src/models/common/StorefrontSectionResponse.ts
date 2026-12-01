import { ListStorefrontSectionsItem, ListStorefrontSectionsItemFromJSON, ListStorefrontSectionsItemToJSON } from '../storefront/ListStorefrontSectionsItem.ts';
export interface StorefrontSectionResponse {
	data: ListStorefrontSectionsItem;
}
export function StorefrontSectionResponseFromJSON(json: any): StorefrontSectionResponse {
	return StorefrontSectionResponseFromJSONTyped(json, false);
}
export function StorefrontSectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSectionResponse {
	if (json == null) return json;
	return {
		'data': ListStorefrontSectionsItemFromJSON(json['data']),
	};
}
export function StorefrontSectionResponseToJSON(value?: StorefrontSectionResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListStorefrontSectionsItemToJSON(value.data),
	};
}
