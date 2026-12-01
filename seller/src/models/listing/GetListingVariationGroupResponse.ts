import { exists } from '../../runtime.ts';
import { GetListingVariationGroupResponseGroup, GetListingVariationGroupResponseGroupFromJSON, GetListingVariationGroupResponseGroupToJSON } from './GetListingVariationGroupResponseGroup.ts';
export interface GetListingVariationGroupResponse {
	group?: GetListingVariationGroupResponseGroup | null;
}
export function GetListingVariationGroupResponseFromJSON(json: any): GetListingVariationGroupResponse {
	return GetListingVariationGroupResponseFromJSONTyped(json, false);
}
export function GetListingVariationGroupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingVariationGroupResponse {
	if (json == null) return json;
	return {
		'group': !exists(json, 'group') ? undefined : GetListingVariationGroupResponseGroupFromJSON(json['group']),
	};
}
export function GetListingVariationGroupResponseToJSON(value?: GetListingVariationGroupResponse | null): any {
	if (value == null) return value;
	return {
		'group': GetListingVariationGroupResponseGroupToJSON(value.group),
	};
}
