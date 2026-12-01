export interface CreateStorefrontConsignmentIntakeAcceptRequestItems {
	title: string;
	photos?: Array<string>;
}
export function CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSON(json: any): CreateStorefrontConsignmentIntakeAcceptRequestItems {
	return CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeAcceptRequestItems {
	if (json == null) return json;
	return {
		'title': json['title'],
		'photos': json['photos'] ?? undefined,
	};
}
export function CreateStorefrontConsignmentIntakeAcceptRequestItemsToJSON(value?: CreateStorefrontConsignmentIntakeAcceptRequestItems | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'photos': value.photos,
	};
}
