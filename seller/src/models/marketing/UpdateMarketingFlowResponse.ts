import { ListMarketingFlowsItem, ListMarketingFlowsItemFromJSON, ListMarketingFlowsItemToJSON } from './ListMarketingFlowsItem.ts';
export interface UpdateMarketingFlowResponse {
	data: ListMarketingFlowsItem;
}
export function UpdateMarketingFlowResponseFromJSON(json: any): UpdateMarketingFlowResponse {
	return UpdateMarketingFlowResponseFromJSONTyped(json, false);
}
export function UpdateMarketingFlowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateMarketingFlowResponse {
	if (json == null) return json;
	return {
		'data': ListMarketingFlowsItemFromJSON(json['data']),
	};
}
export function UpdateMarketingFlowResponseToJSON(value?: UpdateMarketingFlowResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListMarketingFlowsItemToJSON(value.data),
	};
}
