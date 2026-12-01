export interface CreateVariationGroupRequestMembers {
	listingId: string;
	axisValue?: string;
	options?: { [key: string]: any; };
}
export function CreateVariationGroupRequestMembersFromJSON(json: any): CreateVariationGroupRequestMembers {
	return CreateVariationGroupRequestMembersFromJSONTyped(json, false);
}
export function CreateVariationGroupRequestMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupRequestMembers {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'axisValue': json['axisValue'] ?? undefined,
		'options': json['options'] ?? undefined,
	};
}
export function CreateVariationGroupRequestMembersToJSON(value?: CreateVariationGroupRequestMembers | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'axisValue': value.axisValue,
		'options': value.options,
	};
}
