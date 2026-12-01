export interface CreateGamePackBreakResponseDataPulls {
	skuId: string;
	name: string;
	imageUrl?: string | null;
	category: string;
}
export function CreateGamePackBreakResponseDataPullsFromJSON(json: any): CreateGamePackBreakResponseDataPulls {
	return CreateGamePackBreakResponseDataPullsFromJSONTyped(json, false);
}
export function CreateGamePackBreakResponseDataPullsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakResponseDataPulls {
	if (json == null) return json;
	return {
		'skuId': json['skuId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'category': json['category'],
	};
}
export function CreateGamePackBreakResponseDataPullsToJSON(value?: CreateGamePackBreakResponseDataPulls | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'category': value.category,
	};
}
