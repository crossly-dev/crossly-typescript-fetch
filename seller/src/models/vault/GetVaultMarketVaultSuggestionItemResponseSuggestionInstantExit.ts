export interface GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit {
	available: boolean;
	priceCents?: number | null;
	shareOfMarkBps?: number | null;
	reason?: string | null;
	line: string;
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSON(json: any): GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit {
	return GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSONTyped(json, false);
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit {
	if (json == null) return json;
	return {
		'available': json['available'],
		'priceCents': json['priceCents'] ?? undefined,
		'shareOfMarkBps': json['shareOfMarkBps'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'line': json['line'],
	};
}
export function GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExitToJSON(value?: GetVaultMarketVaultSuggestionItemResponseSuggestionInstantExit | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'priceCents': value.priceCents,
		'shareOfMarkBps': value.shareOfMarkBps,
		'reason': value.reason,
		'line': value.line,
	};
}
