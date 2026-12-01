import { UpdateBuyerBoardLayoutRequestItems, UpdateBuyerBoardLayoutRequestItemsFromJSON, UpdateBuyerBoardLayoutRequestItemsToJSON } from './UpdateBuyerBoardLayoutRequestItems.ts';
export interface UpdateBuyerBoardLayoutRequest {
	items: Array<UpdateBuyerBoardLayoutRequestItems>;
}
export function UpdateBuyerBoardLayoutRequestFromJSON(json: any): UpdateBuyerBoardLayoutRequest {
	return UpdateBuyerBoardLayoutRequestFromJSONTyped(json, false);
}
export function UpdateBuyerBoardLayoutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerBoardLayoutRequest {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(UpdateBuyerBoardLayoutRequestItemsFromJSON)),
	};
}
export function UpdateBuyerBoardLayoutRequestToJSON(value?: UpdateBuyerBoardLayoutRequest | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(UpdateBuyerBoardLayoutRequestItemsToJSON)),
	};
}
