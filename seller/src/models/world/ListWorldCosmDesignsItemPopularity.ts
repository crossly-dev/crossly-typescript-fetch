export interface ListWorldCosmDesignsItemPopularity {
	/** Distinct people holding a live copy. */
	holders: number;
	/** Copies issued so far (editions claimed). */
	issued: number;
	/** The design's edition cap. Null = open edition, never eligible (minting it means nothing). */
	maxSupply?: number | null;
	/** Copies resold between players (closed auction sales). */
	resales: number;
	/** People wearing / placing it right now. */
	inUse: number;
	progress: number;
	passed: boolean;
	why?: string | null;
}
export function ListWorldCosmDesignsItemPopularityFromJSON(json: any): ListWorldCosmDesignsItemPopularity {
	return ListWorldCosmDesignsItemPopularityFromJSONTyped(json, false);
}
export function ListWorldCosmDesignsItemPopularityFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCosmDesignsItemPopularity {
	if (json == null) return json;
	return {
		'holders': json['holders'],
		'issued': json['issued'],
		'maxSupply': json['maxSupply'] ?? undefined,
		'resales': json['resales'],
		'inUse': json['inUse'],
		'progress': json['progress'],
		'passed': json['passed'],
		'why': json['why'] ?? undefined,
	};
}
export function ListWorldCosmDesignsItemPopularityToJSON(value?: ListWorldCosmDesignsItemPopularity | null): any {
	if (value == null) return value;
	return {
		'holders': value.holders,
		'issued': value.issued,
		'maxSupply': value.maxSupply,
		'resales': value.resales,
		'inUse': value.inUse,
		'progress': value.progress,
		'passed': value.passed,
		'why': value.why,
	};
}
