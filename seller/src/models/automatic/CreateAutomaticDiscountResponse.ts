import { ListAutomaticDiscountsItem, ListAutomaticDiscountsItemFromJSON, ListAutomaticDiscountsItemToJSON } from './ListAutomaticDiscountsItem.ts';
export interface CreateAutomaticDiscountResponse {
	data: ListAutomaticDiscountsItem;
}
export function CreateAutomaticDiscountResponseFromJSON(json: any): CreateAutomaticDiscountResponse {
	return CreateAutomaticDiscountResponseFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountResponse {
	if (json == null) return json;
	return {
		'data': ListAutomaticDiscountsItemFromJSON(json['data']),
	};
}
export function CreateAutomaticDiscountResponseToJSON(value?: CreateAutomaticDiscountResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListAutomaticDiscountsItemToJSON(value.data),
	};
}
