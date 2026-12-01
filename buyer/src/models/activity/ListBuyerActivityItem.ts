export interface ListBuyerActivityItem {
	id: string;
	namespace: string;
	identifierValue: string;
	retailHost?: string | null;
	pagePriceCents?: number | null;
	matched: boolean;
	bestPriceCents?: number | null;
	observedAt: Date;
}
export function ListBuyerActivityItemFromJSON(json: any): ListBuyerActivityItem {
	return ListBuyerActivityItemFromJSONTyped(json, false);
}
export function ListBuyerActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerActivityItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'namespace': json['namespace'],
		'identifierValue': json['identifierValue'],
		'retailHost': json['retailHost'] ?? undefined,
		'pagePriceCents': json['pagePriceCents'] ?? undefined,
		'matched': json['matched'],
		'bestPriceCents': json['bestPriceCents'] ?? undefined,
		'observedAt': (new Date(json['observedAt'])),
	};
}
export function ListBuyerActivityItemToJSON(value?: ListBuyerActivityItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'namespace': value.namespace,
		'identifierValue': value.identifierValue,
		'retailHost': value.retailHost,
		'pagePriceCents': value.pagePriceCents,
		'matched': value.matched,
		'bestPriceCents': value.bestPriceCents,
		'observedAt': (value.observedAt.toISOString()),
	};
}
