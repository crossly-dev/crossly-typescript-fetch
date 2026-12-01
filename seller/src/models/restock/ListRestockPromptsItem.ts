export interface ListRestockPromptsItem {
	id: string;
	listingId: string;
	inventoryItemId?: string | null;
	platforms: Array<string>;
	newQuantity: number;
	createdAt: Date;
	listingTitle?: string | null;
	listingImages?: Array<string> | null;
	listingPrice?: string | null;
}
export function ListRestockPromptsItemFromJSON(json: any): ListRestockPromptsItem {
	return ListRestockPromptsItemFromJSONTyped(json, false);
}
export function ListRestockPromptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRestockPromptsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'listingId': json['listingId'],
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'platforms': json['platforms'],
		'newQuantity': json['newQuantity'],
		'createdAt': (new Date(json['createdAt'])),
		'listingTitle': json['listingTitle'] ?? undefined,
		'listingImages': json['listingImages'] ?? undefined,
		'listingPrice': json['listingPrice'] ?? undefined,
	};
}
export function ListRestockPromptsItemToJSON(value?: ListRestockPromptsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'listingId': value.listingId,
		'inventoryItemId': value.inventoryItemId,
		'platforms': value.platforms,
		'newQuantity': value.newQuantity,
		'createdAt': (value.createdAt.toISOString()),
		'listingTitle': value.listingTitle,
		'listingImages': value.listingImages,
		'listingPrice': value.listingPrice,
	};
}
