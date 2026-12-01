import { ListRestockOrdersItem, ListRestockOrdersItemFromJSON, ListRestockOrdersItemToJSON } from './ListRestockOrdersItem.ts';
export interface CreateRestockOrderResponse {
	data: ListRestockOrdersItem;
}
export function CreateRestockOrderResponseFromJSON(json: any): CreateRestockOrderResponse {
	return CreateRestockOrderResponseFromJSONTyped(json, false);
}
export function CreateRestockOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRestockOrderResponse {
	if (json == null) return json;
	return {
		'data': ListRestockOrdersItemFromJSON(json['data']),
	};
}
export function CreateRestockOrderResponseToJSON(value?: CreateRestockOrderResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListRestockOrdersItemToJSON(value.data),
	};
}
