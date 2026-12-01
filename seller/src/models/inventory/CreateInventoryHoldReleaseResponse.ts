import { ListInventoryHoldsItem, ListInventoryHoldsItemFromJSON, ListInventoryHoldsItemToJSON } from './ListInventoryHoldsItem.ts';
export interface CreateInventoryHoldReleaseResponse {
	data: ListInventoryHoldsItem;
}
export function CreateInventoryHoldReleaseResponseFromJSON(json: any): CreateInventoryHoldReleaseResponse {
	return CreateInventoryHoldReleaseResponseFromJSONTyped(json, false);
}
export function CreateInventoryHoldReleaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryHoldReleaseResponse {
	if (json == null) return json;
	return {
		'data': ListInventoryHoldsItemFromJSON(json['data']),
	};
}
export function CreateInventoryHoldReleaseResponseToJSON(value?: CreateInventoryHoldReleaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListInventoryHoldsItemToJSON(value.data),
	};
}
