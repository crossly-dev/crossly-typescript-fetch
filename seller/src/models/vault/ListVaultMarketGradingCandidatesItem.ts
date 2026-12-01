export interface ListVaultMarketGradingCandidatesItem {
	source: string;
	id: string;
	title?: string | null;
	imageUrl?: string | null;
	declaredValueCents?: number | null;
	eligible: boolean;
	reason?: string | null;
}
export function ListVaultMarketGradingCandidatesItemFromJSON(json: any): ListVaultMarketGradingCandidatesItem {
	return ListVaultMarketGradingCandidatesItemFromJSONTyped(json, false);
}
export function ListVaultMarketGradingCandidatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradingCandidatesItem {
	if (json == null) return json;
	return {
		'source': json['source'],
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'declaredValueCents': json['declaredValueCents'] ?? undefined,
		'eligible': json['eligible'],
		'reason': json['reason'] ?? undefined,
	};
}
export function ListVaultMarketGradingCandidatesItemToJSON(value?: ListVaultMarketGradingCandidatesItem | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'declaredValueCents': value.declaredValueCents,
		'eligible': value.eligible,
		'reason': value.reason,
	};
}
