import { CreateStorefrontHighlightResponseDataItems, CreateStorefrontHighlightResponseDataItemsFromJSON, CreateStorefrontHighlightResponseDataItemsToJSON } from './CreateStorefrontHighlightResponseDataItems.ts';
export interface CreateStorefrontHighlightResponseData {
	items: Array<CreateStorefrontHighlightResponseDataItems>;
	id: string;
	storefrontId: string;
	title: string;
	/** Custom cover, else the first item's media. */
	coverUrl?: string | null;
	position: number;
}
export function CreateStorefrontHighlightResponseDataFromJSON(json: any): CreateStorefrontHighlightResponseData {
	return CreateStorefrontHighlightResponseDataFromJSONTyped(json, false);
}
export function CreateStorefrontHighlightResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightResponseData {
	if (json == null) return json;
	return {
		'items': ((json['items'] as Array<any>).map(CreateStorefrontHighlightResponseDataItemsFromJSON)),
		'id': json['id'],
		'storefrontId': json['storefrontId'],
		'title': json['title'],
		'coverUrl': json['coverUrl'] ?? undefined,
		'position': json['position'],
	};
}
export function CreateStorefrontHighlightResponseDataToJSON(value?: CreateStorefrontHighlightResponseData | null): any {
	if (value == null) return value;
	return {
		'items': ((value.items as Array<any>).map(CreateStorefrontHighlightResponseDataItemsToJSON)),
		'id': value.id,
		'storefrontId': value.storefrontId,
		'title': value.title,
		'coverUrl': value.coverUrl,
		'position': value.position,
	};
}
