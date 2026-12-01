import { GetAiKeyResolutionResponseFeatures, GetAiKeyResolutionResponseFeaturesFromJSON, GetAiKeyResolutionResponseFeaturesToJSON } from './GetAiKeyResolutionResponseFeatures.ts';
import { GetAiKeyResolutionResponseGroups, GetAiKeyResolutionResponseGroupsFromJSON, GetAiKeyResolutionResponseGroupsToJSON } from './GetAiKeyResolutionResponseGroups.ts';
export interface GetAiKeyResolutionResponse {
	storefrontId?: string | null;
	windowDays: number;
	/** True when the caller has a personal key (personal surfaces use it). */
	personalKey: boolean;
	groups: Array<GetAiKeyResolutionResponseGroups>;
	features: Array<GetAiKeyResolutionResponseFeatures>;
}
export function GetAiKeyResolutionResponseFromJSON(json: any): GetAiKeyResolutionResponse {
	return GetAiKeyResolutionResponseFromJSONTyped(json, false);
}
export function GetAiKeyResolutionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiKeyResolutionResponse {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'windowDays': json['windowDays'],
		'personalKey': json['personalKey'],
		'groups': ((json['groups'] as Array<any>).map(GetAiKeyResolutionResponseGroupsFromJSON)),
		'features': ((json['features'] as Array<any>).map(GetAiKeyResolutionResponseFeaturesFromJSON)),
	};
}
export function GetAiKeyResolutionResponseToJSON(value?: GetAiKeyResolutionResponse | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'windowDays': value.windowDays,
		'personalKey': value.personalKey,
		'groups': ((value.groups as Array<any>).map(GetAiKeyResolutionResponseGroupsToJSON)),
		'features': ((value.features as Array<any>).map(GetAiKeyResolutionResponseFeaturesToJSON)),
	};
}
