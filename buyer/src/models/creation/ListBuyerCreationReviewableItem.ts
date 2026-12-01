import { exists } from '../../runtime.ts';
import { ListBuyerCreationReviewableItemReview, ListBuyerCreationReviewableItemReviewFromJSON, ListBuyerCreationReviewableItemReviewToJSON } from './ListBuyerCreationReviewableItemReview.ts';
export interface ListBuyerCreationReviewableItem {
	ref: string;
	format: string;
	id: string;
	name: string;
	previewImageUrl?: string | null;
	purchaseRef: string;
	acquiredAt: string;
	review?: ListBuyerCreationReviewableItemReview | null;
}
export function ListBuyerCreationReviewableItemFromJSON(json: any): ListBuyerCreationReviewableItem {
	return ListBuyerCreationReviewableItemFromJSONTyped(json, false);
}
export function ListBuyerCreationReviewableItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCreationReviewableItem {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'format': json['format'],
		'id': json['id'],
		'name': json['name'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'purchaseRef': json['purchaseRef'],
		'acquiredAt': json['acquiredAt'],
		'review': !exists(json, 'review') ? undefined : ListBuyerCreationReviewableItemReviewFromJSON(json['review']),
	};
}
export function ListBuyerCreationReviewableItemToJSON(value?: ListBuyerCreationReviewableItem | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'format': value.format,
		'id': value.id,
		'name': value.name,
		'previewImageUrl': value.previewImageUrl,
		'purchaseRef': value.purchaseRef,
		'acquiredAt': value.acquiredAt,
		'review': ListBuyerCreationReviewableItemReviewToJSON(value.review),
	};
}
