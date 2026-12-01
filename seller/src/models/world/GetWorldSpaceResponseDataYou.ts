/** Your place in it, when signed in: role and status, or null. */
export interface GetWorldSpaceResponseDataYou {
	role: string;
	status: string;
}
export function GetWorldSpaceResponseDataYouFromJSON(json: any): GetWorldSpaceResponseDataYou {
	return GetWorldSpaceResponseDataYouFromJSONTyped(json, false);
}
export function GetWorldSpaceResponseDataYouFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponseDataYou {
	if (json == null) return json;
	return {
		'role': json['role'],
		'status': json['status'],
	};
}
export function GetWorldSpaceResponseDataYouToJSON(value?: GetWorldSpaceResponseDataYou | null): any {
	if (value == null) return value;
	return {
		'role': value.role,
		'status': value.status,
	};
}
