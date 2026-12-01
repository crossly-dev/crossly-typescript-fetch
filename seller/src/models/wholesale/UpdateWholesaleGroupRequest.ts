export interface UpdateWholesaleGroupRequest {
	name?: string;
	discountPercentBps?: number;
	active?: boolean;
}
export function UpdateWholesaleGroupRequestFromJSON(json: any): UpdateWholesaleGroupRequest {
	return UpdateWholesaleGroupRequestFromJSONTyped(json, false);
}
export function UpdateWholesaleGroupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleGroupRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'discountPercentBps': json['discountPercentBps'] ?? undefined,
		'active': json['active'] ?? undefined,
	};
}
export function UpdateWholesaleGroupRequestToJSON(value?: UpdateWholesaleGroupRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'discountPercentBps': value.discountPercentBps,
		'active': value.active,
	};
}
