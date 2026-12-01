import { ListWorldExperienceProductsItem, ListWorldExperienceProductsItemFromJSON, ListWorldExperienceProductsItemToJSON } from '../world/ListWorldExperienceProductsItem.ts';
export interface WorldExperienceProductResponse {
	data: ListWorldExperienceProductsItem;
}
export function WorldExperienceProductResponseFromJSON(json: any): WorldExperienceProductResponse {
	return WorldExperienceProductResponseFromJSONTyped(json, false);
}
export function WorldExperienceProductResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldExperienceProductResponse {
	if (json == null) return json;
	return {
		'data': ListWorldExperienceProductsItemFromJSON(json['data']),
	};
}
export function WorldExperienceProductResponseToJSON(value?: WorldExperienceProductResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldExperienceProductsItemToJSON(value.data),
	};
}
