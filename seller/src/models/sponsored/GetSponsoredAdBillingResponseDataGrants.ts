export interface GetSponsoredAdBillingResponseDataGrants {
	id: string;
	baseUnits: string;
	memo?: string | null;
	expiresAt?: string | null;
	createdAt: string;
}
export function GetSponsoredAdBillingResponseDataGrantsFromJSON(json: any): GetSponsoredAdBillingResponseDataGrants {
	return GetSponsoredAdBillingResponseDataGrantsFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataGrantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataGrants {
	if (json == null) return json;
	return {
		'id': json['id'],
		'baseUnits': json['baseUnits'],
		'memo': json['memo'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetSponsoredAdBillingResponseDataGrantsToJSON(value?: GetSponsoredAdBillingResponseDataGrants | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'baseUnits': value.baseUnits,
		'memo': value.memo,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
	};
}
