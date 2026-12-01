import { CreateBrandingDropPublishResponseDataConfigWhatKindsItem, CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSON, CreateBrandingDropPublishResponseDataConfigWhatKindsItemToJSON } from './CreateBrandingDropPublishResponseDataConfigWhatKindsItem.ts';
export interface CreateBrandingDropPublishResponseDataConfigWhat {
	kinds: Array<CreateBrandingDropPublishResponseDataConfigWhatKindsItem>;
	listingIds: Array<string>;
	variantIds: Array<string>;
	bundle?: { [key: string]: any; } | null;
	mysteryBox?: { [key: string]: any; } | null;
	nftTwin?: { [key: string]: any; } | null;
}
export function CreateBrandingDropPublishResponseDataConfigWhatFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigWhat {
	return CreateBrandingDropPublishResponseDataConfigWhatFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataConfigWhatFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigWhat {
	if (json == null) return json;
	return {
		'kinds': ((json['kinds'] as Array<any>).map(CreateBrandingDropPublishResponseDataConfigWhatKindsItemFromJSON)),
		'listingIds': json['listingIds'],
		'variantIds': json['variantIds'],
		'bundle': json['bundle'] ?? undefined,
		'mysteryBox': json['mysteryBox'] ?? undefined,
		'nftTwin': json['nftTwin'] ?? undefined,
	};
}
export function CreateBrandingDropPublishResponseDataConfigWhatToJSON(value?: CreateBrandingDropPublishResponseDataConfigWhat | null): any {
	if (value == null) return value;
	return {
		'kinds': ((value.kinds as Array<any>).map(CreateBrandingDropPublishResponseDataConfigWhatKindsItemToJSON)),
		'listingIds': value.listingIds,
		'variantIds': value.variantIds,
		'bundle': value.bundle,
		'mysteryBox': value.mysteryBox,
		'nftTwin': value.nftTwin,
	};
}
