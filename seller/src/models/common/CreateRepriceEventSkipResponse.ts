import { ListRepriceEventsItem, ListRepriceEventsItemFromJSON, ListRepriceEventsItemToJSON } from './ListRepriceEventsItem.ts';
export interface CreateRepriceEventSkipResponse {
	data: ListRepriceEventsItem;
}
export function CreateRepriceEventSkipResponseFromJSON(json: any): CreateRepriceEventSkipResponse {
	return CreateRepriceEventSkipResponseFromJSONTyped(json, false);
}
export function CreateRepriceEventSkipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRepriceEventSkipResponse {
	if (json == null) return json;
	return {
		'data': ListRepriceEventsItemFromJSON(json['data']),
	};
}
export function CreateRepriceEventSkipResponseToJSON(value?: CreateRepriceEventSkipResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListRepriceEventsItemToJSON(value.data),
	};
}
