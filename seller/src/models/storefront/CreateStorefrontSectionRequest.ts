export interface CreateStorefrontSectionRequest {
	kind?: CreateStorefrontSectionRequestKindEnum;
	title?: string;
	listingIds?: Array<string>;
	config?: { [key: string]: any; };
	visible?: boolean;
}
export enum CreateStorefrontSectionRequestKindEnum {
	Listings = 'listings',
	Collections = 'collections',
	About = 'about',
	Faq = 'faq',
	Social = 'social',
	Policies = 'policies',
	Hero = 'hero',
	Announcement = 'announcement',
	Creations = 'creations'
}
export function CreateStorefrontSectionRequestFromJSON(json: any): CreateStorefrontSectionRequest {
	return CreateStorefrontSectionRequestFromJSONTyped(json, false);
}
export function CreateStorefrontSectionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSectionRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'] ?? undefined,
		'title': json['title'] ?? undefined,
		'listingIds': json['listingIds'] ?? undefined,
		'config': json['config'] ?? undefined,
		'visible': json['visible'] ?? undefined,
	};
}
export function CreateStorefrontSectionRequestToJSON(value?: CreateStorefrontSectionRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'title': value.title,
		'listingIds': value.listingIds,
		'config': value.config,
		'visible': value.visible,
	};
}
