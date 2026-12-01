import { ListWorldTransferRequestsItem, ListWorldTransferRequestsItemFromJSON, ListWorldTransferRequestsItemToJSON } from '../world/ListWorldTransferRequestsItem.ts';
export interface WorldResponse2 {
	data: ListWorldTransferRequestsItem;
}
export function WorldResponse2FromJSON(json: any): WorldResponse2 {
	return WorldResponse2FromJSONTyped(json, false);
}
export function WorldResponse2FromJSONTyped(json: any, ignoreDiscriminator: boolean): WorldResponse2 {
	if (json == null) return json;
	return {
		'data': ListWorldTransferRequestsItemFromJSON(json['data']),
	};
}
export function WorldResponse2ToJSON(value?: WorldResponse2 | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldTransferRequestsItemToJSON(value.data),
	};
}
