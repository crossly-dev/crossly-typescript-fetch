export interface GetWorldExperienceSplitResponseDataCurrentShares {
	userId: string;
	handle?: string | null;
	displayName?: string | null;
	bps: number;
}
export function GetWorldExperienceSplitResponseDataCurrentSharesFromJSON(json: any): GetWorldExperienceSplitResponseDataCurrentShares {
	return GetWorldExperienceSplitResponseDataCurrentSharesFromJSONTyped(json, false);
}
export function GetWorldExperienceSplitResponseDataCurrentSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponseDataCurrentShares {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'handle': json['handle'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'bps': json['bps'],
	};
}
export function GetWorldExperienceSplitResponseDataCurrentSharesToJSON(value?: GetWorldExperienceSplitResponseDataCurrentShares | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'handle': value.handle,
		'displayName': value.displayName,
		'bps': value.bps,
	};
}
