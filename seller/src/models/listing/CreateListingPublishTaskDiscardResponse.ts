import { ListListingPublishTasksItem, ListListingPublishTasksItemFromJSON, ListListingPublishTasksItemToJSON } from './ListListingPublishTasksItem.ts';
export interface CreateListingPublishTaskDiscardResponse {
	data: ListListingPublishTasksItem;
}
export function CreateListingPublishTaskDiscardResponseFromJSON(json: any): CreateListingPublishTaskDiscardResponse {
	return CreateListingPublishTaskDiscardResponseFromJSONTyped(json, false);
}
export function CreateListingPublishTaskDiscardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskDiscardResponse {
	if (json == null) return json;
	return {
		'data': ListListingPublishTasksItemFromJSON(json['data']),
	};
}
export function CreateListingPublishTaskDiscardResponseToJSON(value?: CreateListingPublishTaskDiscardResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListListingPublishTasksItemToJSON(value.data),
	};
}
