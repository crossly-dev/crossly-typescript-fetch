export interface UpdateStorefrontSectionRequest {
	title?: string;
	listingIds?: Array<string>;
	visible?: boolean;
	position?: number;
	config?: { [key: string]: any; };
}
export function UpdateStorefrontSectionRequestFromJSON(json: any): UpdateStorefrontSectionRequest {
	return UpdateStorefrontSectionRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontSectionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSectionRequest {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'visible': json['visible'] ?? undefined,
		'position': json['position'] ?? undefined,
		'config': json['config'] ?? undefined,
	};
}
export function UpdateStorefrontSectionRequestToJSON(value?: UpdateStorefrontSectionRequest | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'listingIds': value.listingIds,
		'visible': value.visible,
		'position': value.position,
		'config': value.config,
	};
}
