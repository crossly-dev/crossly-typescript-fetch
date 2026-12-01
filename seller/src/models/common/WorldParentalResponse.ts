import { ListWorldParentalChildrenItem, ListWorldParentalChildrenItemFromJSON, ListWorldParentalChildrenItemToJSON } from '../world/ListWorldParentalChildrenItem.ts';
export interface WorldParentalResponse {
	data: ListWorldParentalChildrenItem;
}
export function WorldParentalResponseFromJSON(json: any): WorldParentalResponse {
	return WorldParentalResponseFromJSONTyped(json, false);
}
export function WorldParentalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldParentalResponse {
	if (json == null) return json;
	return {
		'data': ListWorldParentalChildrenItemFromJSON(json['data']),
	};
}
export function WorldParentalResponseToJSON(value?: WorldParentalResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldParentalChildrenItemToJSON(value.data),
	};
}
