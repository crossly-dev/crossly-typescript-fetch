import { ListDiscountHoldersItem, ListDiscountHoldersItemFromJSON, ListDiscountHoldersItemToJSON } from './ListDiscountHoldersItem.ts';
export interface CreateDiscountHolderResponse {
	data: ListDiscountHoldersItem;
}
export function CreateDiscountHolderResponseFromJSON(json: any): CreateDiscountHolderResponse {
	return CreateDiscountHolderResponseFromJSONTyped(json, false);
}
export function CreateDiscountHolderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountHolderResponse {
	if (json == null) return json;
	return {
		'data': ListDiscountHoldersItemFromJSON(json['data']),
	};
}
export function CreateDiscountHolderResponseToJSON(value?: CreateDiscountHolderResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListDiscountHoldersItemToJSON(value.data),
	};
}
