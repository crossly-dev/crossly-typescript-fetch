import { GetProductFeedItemResponseOverrides, GetProductFeedItemResponseOverridesFromJSON, GetProductFeedItemResponseOverridesToJSON } from './GetProductFeedItemResponseOverrides.ts';
export interface GetProductFeedItemResponse {
	overrides: Array<GetProductFeedItemResponseOverrides>;
}
export function GetProductFeedItemResponseFromJSON(json: any): GetProductFeedItemResponse {
	return GetProductFeedItemResponseFromJSONTyped(json, false);
}
export function GetProductFeedItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductFeedItemResponse {
	if (json == null) return json;
	return {
		'overrides': ((json['overrides'] as Array<any>).map(GetProductFeedItemResponseOverridesFromJSON)),
	};
}
export function GetProductFeedItemResponseToJSON(value?: GetProductFeedItemResponse | null): any {
	if (value == null) return value;
	return {
		'overrides': ((value.overrides as Array<any>).map(GetProductFeedItemResponseOverridesToJSON)),
	};
}
