export interface GetCustomerResolveResponseFlags {
	vip: boolean;
	problem: boolean;
}
export function GetCustomerResolveResponseFlagsFromJSON(json: any): GetCustomerResolveResponseFlags {
	return GetCustomerResolveResponseFlagsFromJSONTyped(json, false);
}
export function GetCustomerResolveResponseFlagsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseFlags {
	if (json == null) return json;
	return {
		'vip': json['vip'],
		'problem': json['problem'],
	};
}
export function GetCustomerResolveResponseFlagsToJSON(value?: GetCustomerResolveResponseFlags | null): any {
	if (value == null) return value;
	return {
		'vip': value.vip,
		'problem': value.problem,
	};
}
