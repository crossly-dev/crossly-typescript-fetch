export interface ListWorldProvenanceItem {
	platformListingId: string;
	/** The listing's public slug (what an order line carries), or null. */
	slug?: string | null;
	kind: ListWorldProvenanceItemKindEnum;
	/** The place's name, resolved (null when it is gone). */
	place?: string | null;
	/** When it was bought (ISO). */
	at: string;
	line: string;
}
export enum ListWorldProvenanceItemKindEnum {
	Window = 'window',
	Drop = 'drop',
	Auction = 'auction',
	Room = 'room',
	Agent = 'agent',
	Stall = 'stall',
	Worn = 'worn',
	Space = 'space'
}
export function ListWorldProvenanceItemFromJSON(json: any): ListWorldProvenanceItem {
	return ListWorldProvenanceItemFromJSONTyped(json, false);
}
export function ListWorldProvenanceItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldProvenanceItem {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'slug': json['slug'] ?? undefined,
		'kind': json['kind'],
		'place': json['place'] ?? undefined,
		'at': json['at'],
		'line': json['line'],
	};
}
export function ListWorldProvenanceItemToJSON(value?: ListWorldProvenanceItem | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'slug': value.slug,
		'kind': value.kind,
		'place': value.place,
		'at': value.at,
		'line': value.line,
	};
}
