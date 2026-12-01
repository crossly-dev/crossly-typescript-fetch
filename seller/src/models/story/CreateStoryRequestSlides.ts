import { exists } from '../../runtime.ts';
import { ListStorefrontHighlightsItemItemsMediaTransform, ListStorefrontHighlightsItemItemsMediaTransformFromJSON, ListStorefrontHighlightsItemItemsMediaTransformToJSON } from '../storefront/ListStorefrontHighlightsItemItemsMediaTransform.ts';
export interface CreateStoryRequestSlides {
	mediaUrl: string;
	mediaKind?: CreateStoryRequestSlidesMediaKindEnum;
	caption?: string;
	taggedListingIds?: Array<string>;
	overlays?: Array<any>;
	fit?: CreateStoryRequestSlidesFitEnum;
	mediaTransform?: ListStorefrontHighlightsItemItemsMediaTransform;
}
export enum CreateStoryRequestSlidesMediaKindEnum {
	Image = 'image',
	Video = 'video'
}/**
*/
export enum CreateStoryRequestSlidesFitEnum {
	Cover = 'cover',
	Contain = 'contain'
}
export function CreateStoryRequestSlidesFromJSON(json: any): CreateStoryRequestSlides {
	return CreateStoryRequestSlidesFromJSONTyped(json, false);
}
export function CreateStoryRequestSlidesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoryRequestSlides {
	if (json == null) return json;
	return {
		'mediaUrl': json['mediaUrl'],
		'mediaKind': json['mediaKind'] ?? undefined,
		'caption': json['caption'] ?? undefined,
		'taggedListingIds': json['taggedListingIds'] ?? undefined,
		'overlays': json['overlays'] ?? undefined,
		'fit': json['fit'] ?? undefined,
		'mediaTransform': !exists(json, 'mediaTransform') ? undefined : ListStorefrontHighlightsItemItemsMediaTransformFromJSON(json['mediaTransform']),
	};
}
export function CreateStoryRequestSlidesToJSON(value?: CreateStoryRequestSlides | null): any {
	if (value == null) return value;
	return {
		'mediaUrl': value.mediaUrl,
		'mediaKind': value.mediaKind,
		'caption': value.caption,
		'taggedListingIds': value.taggedListingIds,
		'overlays': value.overlays,
		'fit': value.fit,
		'mediaTransform': ListStorefrontHighlightsItemItemsMediaTransformToJSON(value.mediaTransform),
	};
}
