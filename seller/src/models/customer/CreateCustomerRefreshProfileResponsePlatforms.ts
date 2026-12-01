export interface CreateCustomerRefreshProfileResponsePlatforms {
	platform: string;
	queued: boolean;
	reason?: string | null;
}
export function CreateCustomerRefreshProfileResponsePlatformsFromJSON(json: any): CreateCustomerRefreshProfileResponsePlatforms {
	return CreateCustomerRefreshProfileResponsePlatformsFromJSONTyped(json, false);
}
export function CreateCustomerRefreshProfileResponsePlatformsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCustomerRefreshProfileResponsePlatforms {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'queued': json['queued'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateCustomerRefreshProfileResponsePlatformsToJSON(value?: CreateCustomerRefreshProfileResponsePlatforms | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'queued': value.queued,
		'reason': value.reason,
	};
}
