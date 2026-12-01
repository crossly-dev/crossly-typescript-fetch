export interface GetConnectionPolicyManagementOptionItem {
	id: string;
	name: string;
	/** Free-form hints the platform reports (payment policy, rate limits…), shown under the name. */
	detail?: string | null;
}
export function GetConnectionPolicyManagementOptionItemFromJSON(json: any): GetConnectionPolicyManagementOptionItem {
	return GetConnectionPolicyManagementOptionItemFromJSONTyped(json, false);
}
export function GetConnectionPolicyManagementOptionItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionPolicyManagementOptionItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'detail': json['detail'] ?? undefined,
	};
}
export function GetConnectionPolicyManagementOptionItemToJSON(value?: GetConnectionPolicyManagementOptionItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'detail': value.detail,
	};
}
