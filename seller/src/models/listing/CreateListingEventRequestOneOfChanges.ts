export interface CreateListingEventRequestOneOfChanges {
	title?: string;
	price?: number;
	quantity?: number;
	url?: string;
	images?: Array<string>;
}
export function CreateListingEventRequestOneOfChangesFromJSON(json: any): CreateListingEventRequestOneOfChanges {
	return CreateListingEventRequestOneOfChangesFromJSONTyped(json, false);
}
export function CreateListingEventRequestOneOfChangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventRequestOneOfChanges {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'price': json['price'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'url': json['url'] ?? undefined,
		'images': json['images'] ?? undefined,
	};
}
export function CreateListingEventRequestOneOfChangesToJSON(value?: CreateListingEventRequestOneOfChanges | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'price': value.price,
		'quantity': value.quantity,
		'url': value.url,
		'images': value.images,
	};
}
