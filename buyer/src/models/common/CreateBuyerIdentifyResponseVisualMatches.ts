export interface CreateBuyerIdentifyResponseVisualMatches {
	slug: string;
	title: string;
	priceCents: number;
	imageUrl?: string | null;
	/** Cosine similarity. Higher is closer. */
	score: number;
}
export function CreateBuyerIdentifyResponseVisualMatchesFromJSON(json: any): CreateBuyerIdentifyResponseVisualMatches {
	return CreateBuyerIdentifyResponseVisualMatchesFromJSONTyped(json, false);
}
export function CreateBuyerIdentifyResponseVisualMatchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerIdentifyResponseVisualMatches {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'score': json['score'],
	};
}
export function CreateBuyerIdentifyResponseVisualMatchesToJSON(value?: CreateBuyerIdentifyResponseVisualMatches | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
		'score': value.score,
	};
}
