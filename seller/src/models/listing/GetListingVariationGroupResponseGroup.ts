export interface GetListingVariationGroupResponseGroup {
	groupListingId: string;
	axisValue?: string | null;
}
export function GetListingVariationGroupResponseGroupFromJSON(json: any): GetListingVariationGroupResponseGroup {
	return GetListingVariationGroupResponseGroupFromJSONTyped(json, false);
}
export function GetListingVariationGroupResponseGroupFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingVariationGroupResponseGroup {
	if (json == null) return json;
	return {
		'groupListingId': json['groupListingId'],
		'axisValue': json['axisValue'] ?? undefined,
	};
}
export function GetListingVariationGroupResponseGroupToJSON(value?: GetListingVariationGroupResponseGroup | null): any {
	if (value == null) return value;
	return {
		'groupListingId': value.groupListingId,
		'axisValue': value.axisValue,
	};
}
