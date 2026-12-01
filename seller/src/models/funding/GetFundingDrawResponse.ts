import { ListFundingDrawsItem, ListFundingDrawsItemFromJSON, ListFundingDrawsItemToJSON } from './ListFundingDrawsItem.ts';
export interface GetFundingDrawResponse {
	data: ListFundingDrawsItem;
}
export function GetFundingDrawResponseFromJSON(json: any): GetFundingDrawResponse {
	return GetFundingDrawResponseFromJSONTyped(json, false);
}
export function GetFundingDrawResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingDrawResponse {
	if (json == null) return json;
	return {
		'data': ListFundingDrawsItemFromJSON(json['data']),
	};
}
export function GetFundingDrawResponseToJSON(value?: GetFundingDrawResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListFundingDrawsItemToJSON(value.data),
	};
}
