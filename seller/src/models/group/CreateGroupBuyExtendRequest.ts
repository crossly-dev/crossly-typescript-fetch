export interface CreateGroupBuyExtendRequest {
	days: number;
}
export function CreateGroupBuyExtendRequestFromJSON(json: any): CreateGroupBuyExtendRequest {
	return CreateGroupBuyExtendRequestFromJSONTyped(json, false);
}
export function CreateGroupBuyExtendRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyExtendRequest {
	if (json == null) return json;
	return {
		'days': json['days'],
	};
}
export function CreateGroupBuyExtendRequestToJSON(value?: CreateGroupBuyExtendRequest | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
	};
}
