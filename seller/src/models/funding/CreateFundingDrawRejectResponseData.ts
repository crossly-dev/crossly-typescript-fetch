import { ListFundingDrawsItem, ListFundingDrawsItemFromJSON, ListFundingDrawsItemToJSON } from './ListFundingDrawsItem.ts';
export interface CreateFundingDrawRejectResponseData {
	draw: ListFundingDrawsItem;
}
export function CreateFundingDrawRejectResponseDataFromJSON(json: any): CreateFundingDrawRejectResponseData {
	return CreateFundingDrawRejectResponseDataFromJSONTyped(json, false);
}
export function CreateFundingDrawRejectResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawRejectResponseData {
	if (json == null) return json;
	return {
		'draw': ListFundingDrawsItemFromJSON(json['draw']),
	};
}
export function CreateFundingDrawRejectResponseDataToJSON(value?: CreateFundingDrawRejectResponseData | null): any {
	if (value == null) return value;
	return {
		'draw': ListFundingDrawsItemToJSON(value.draw),
	};
}
