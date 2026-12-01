export interface GetBuyerCreatorResponseDataCreator {
	handle: string;
	displayName?: string | null;
	bio?: string | null;
	avatarUrl?: string | null;
	code?: string | null;
}
export function GetBuyerCreatorResponseDataCreatorFromJSON(json: any): GetBuyerCreatorResponseDataCreator {
	return GetBuyerCreatorResponseDataCreatorFromJSONTyped(json, false);
}
export function GetBuyerCreatorResponseDataCreatorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreatorResponseDataCreator {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'] ?? undefined,
		'bio': json['bio'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'code': json['code'] ?? undefined,
	};
}
export function GetBuyerCreatorResponseDataCreatorToJSON(value?: GetBuyerCreatorResponseDataCreator | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'bio': value.bio,
		'avatarUrl': value.avatarUrl,
		'code': value.code,
	};
}
