/** E5: only set by getSellerDrop (null when the drop has no restock run). */
export interface ListBrandingDropsItemLinkedGroupBuy {
	id: string;
	status: string;
	goal: number;
	committed: number;
	buyers: number;
	/** committed / goal, 0..100. */
	percent: number;
	closesAt: string;
	/** Until then only the drop's entrants may join. */
	priorityUntil?: string | null;
	finalPriceCents?: number | null;
	/** The buyer link the seller shares. */
	sharePath: string;
}
export function ListBrandingDropsItemLinkedGroupBuyFromJSON(json: any): ListBrandingDropsItemLinkedGroupBuy {
	return ListBrandingDropsItemLinkedGroupBuyFromJSONTyped(json, false);
}
export function ListBrandingDropsItemLinkedGroupBuyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemLinkedGroupBuy {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'goal': json['goal'],
		'committed': json['committed'],
		'buyers': json['buyers'],
		'percent': json['percent'],
		'closesAt': json['closesAt'],
		'priorityUntil': json['priorityUntil'] ?? undefined,
		'finalPriceCents': json['finalPriceCents'] ?? undefined,
		'sharePath': json['sharePath'],
	};
}
export function ListBrandingDropsItemLinkedGroupBuyToJSON(value?: ListBrandingDropsItemLinkedGroupBuy | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'goal': value.goal,
		'committed': value.committed,
		'buyers': value.buyers,
		'percent': value.percent,
		'closesAt': value.closesAt,
		'priorityUntil': value.priorityUntil,
		'finalPriceCents': value.finalPriceCents,
		'sharePath': value.sharePath,
	};
}
