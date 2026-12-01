export interface GetAnalyticMarketplaceResponseDataReturnReasons {
	platform: string;
	category?: string | null;
	reason?: string | null;
	returns: number;
}
export function GetAnalyticMarketplaceResponseDataReturnReasonsFromJSON(json: any): GetAnalyticMarketplaceResponseDataReturnReasons {
	return GetAnalyticMarketplaceResponseDataReturnReasonsFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceResponseDataReturnReasonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceResponseDataReturnReasons {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'category': json['category'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'returns': json['returns'],
	};
}
export function GetAnalyticMarketplaceResponseDataReturnReasonsToJSON(value?: GetAnalyticMarketplaceResponseDataReturnReasons | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'category': value.category,
		'reason': value.reason,
		'returns': value.returns,
	};
}
