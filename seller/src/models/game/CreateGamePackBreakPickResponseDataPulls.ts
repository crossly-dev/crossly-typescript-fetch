export interface CreateGamePackBreakPickResponseDataPulls {
	/** The lowest open ask when the pack was dealt, in cents. */
	askCents: number;
	/** The piece's market page. */
	href: string;
	skuId: string;
	name: string;
	imageUrl?: string | null;
	category: string;
}
export function CreateGamePackBreakPickResponseDataPullsFromJSON(json: any): CreateGamePackBreakPickResponseDataPulls {
	return CreateGamePackBreakPickResponseDataPullsFromJSONTyped(json, false);
}
export function CreateGamePackBreakPickResponseDataPullsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakPickResponseDataPulls {
	if (json == null) return json;
	return {
		'askCents': json['askCents'],
		'href': json['href'],
		'skuId': json['skuId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'category': json['category'],
	};
}
export function CreateGamePackBreakPickResponseDataPullsToJSON(value?: CreateGamePackBreakPickResponseDataPulls | null): any {
	if (value == null) return value;
	return {
		'askCents': value.askCents,
		'href': value.href,
		'skuId': value.skuId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'category': value.category,
	};
}
