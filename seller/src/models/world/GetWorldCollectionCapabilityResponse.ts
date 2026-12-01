import { ListWorldCapabilityDeclarationsItem, ListWorldCapabilityDeclarationsItemFromJSON, ListWorldCapabilityDeclarationsItemToJSON } from './ListWorldCapabilityDeclarationsItem.ts';
export interface GetWorldCollectionCapabilityResponse {
	data: ListWorldCapabilityDeclarationsItem;
}
export function GetWorldCollectionCapabilityResponseFromJSON(json: any): GetWorldCollectionCapabilityResponse {
	return GetWorldCollectionCapabilityResponseFromJSONTyped(json, false);
}
export function GetWorldCollectionCapabilityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCollectionCapabilityResponse {
	if (json == null) return json;
	return {
		'data': ListWorldCapabilityDeclarationsItemFromJSON(json['data']),
	};
}
export function GetWorldCollectionCapabilityResponseToJSON(value?: GetWorldCollectionCapabilityResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListWorldCapabilityDeclarationsItemToJSON(value.data),
	};
}
