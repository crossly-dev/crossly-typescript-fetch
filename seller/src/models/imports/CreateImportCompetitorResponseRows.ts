export interface CreateImportCompetitorResponseRows {
	line: number;
	state: CreateImportCompetitorResponseRowsStateEnum;
	title?: string | null;
	sku?: string | null;
	/** The price cell as the file wrote it. */
	price?: string | null;
	links: Array<{ [key: string]: any; }>;
	message?: string | null;
	/** The item written (after a commit) or matched (a merge, an already-in row). */
	itemId?: string | null;
	/** The draft listing created, or the listing the row is already in. */
	listingId?: string | null;
}
export enum CreateImportCompetitorResponseRowsStateEnum {
	Problem = 'problem',
	WillCreate = 'will_create',
	WillMerge = 'will_merge',
	AlreadyIn = 'already_in',
	OverLimit = 'over_limit'
}
export function CreateImportCompetitorResponseRowsFromJSON(json: any): CreateImportCompetitorResponseRows {
	return CreateImportCompetitorResponseRowsFromJSONTyped(json, false);
}
export function CreateImportCompetitorResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportCompetitorResponseRows {
	if (json == null) return json;
	return {
		'line': json['line'],
		'state': json['state'],
		'title': json['title'] ?? undefined,
		'sku': json['sku'] ?? undefined,
		'price': json['price'] ?? undefined,
		'links': json['links'],
		'message': json['message'] ?? undefined,
		'itemId': json['itemId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
	};
}
export function CreateImportCompetitorResponseRowsToJSON(value?: CreateImportCompetitorResponseRows | null): any {
	if (value == null) return value;
	return {
		'line': value.line,
		'state': value.state,
		'title': value.title,
		'sku': value.sku,
		'price': value.price,
		'links': value.links,
		'message': value.message,
		'itemId': value.itemId,
		'listingId': value.listingId,
	};
}
