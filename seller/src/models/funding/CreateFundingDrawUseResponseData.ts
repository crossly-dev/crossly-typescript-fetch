import { ListFundingDrawsItem, ListFundingDrawsItemFromJSON, ListFundingDrawsItemToJSON } from './ListFundingDrawsItem.ts';
export interface CreateFundingDrawUseResponseData {
	draw: ListFundingDrawsItem;
	duplicate: boolean;
	approvalsNeeded?: number;
}
export function CreateFundingDrawUseResponseDataFromJSON(json: any): CreateFundingDrawUseResponseData {
	return CreateFundingDrawUseResponseDataFromJSONTyped(json, false);
}
export function CreateFundingDrawUseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawUseResponseData {
	if (json == null) return json;
	return {
		'draw': ListFundingDrawsItemFromJSON(json['draw']),
		'duplicate': json['duplicate'],
		'approvalsNeeded': json['approvalsNeeded'] ?? undefined,
	};
}
export function CreateFundingDrawUseResponseDataToJSON(value?: CreateFundingDrawUseResponseData | null): any {
	if (value == null) return value;
	return {
		'draw': ListFundingDrawsItemToJSON(value.draw),
		'duplicate': value.duplicate,
		'approvalsNeeded': value.approvalsNeeded,
	};
}
