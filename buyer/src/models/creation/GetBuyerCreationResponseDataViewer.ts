import { exists } from '../../runtime.ts';
import { GetBuyerCreationResponseDataViewerReview, GetBuyerCreationResponseDataViewerReviewFromJSON, GetBuyerCreationResponseDataViewerReviewToJSON } from './GetBuyerCreationResponseDataViewerReview.ts';
export interface GetBuyerCreationResponseDataViewer {
	signedIn: boolean;
	purchaseRef?: string | null;
	canReview: boolean;
	review?: GetBuyerCreationResponseDataViewerReview | null;
}
export function GetBuyerCreationResponseDataViewerFromJSON(json: any): GetBuyerCreationResponseDataViewer {
	return GetBuyerCreationResponseDataViewerFromJSONTyped(json, false);
}
export function GetBuyerCreationResponseDataViewerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCreationResponseDataViewer {
	if (json == null) return json;
	return {
		'signedIn': json['signedIn'],
		'purchaseRef': json['purchaseRef'] ?? undefined,
		'canReview': json['canReview'],
		'review': !exists(json, 'review') ? undefined : GetBuyerCreationResponseDataViewerReviewFromJSON(json['review']),
	};
}
export function GetBuyerCreationResponseDataViewerToJSON(value?: GetBuyerCreationResponseDataViewer | null): any {
	if (value == null) return value;
	return {
		'signedIn': value.signedIn,
		'purchaseRef': value.purchaseRef,
		'canReview': value.canReview,
		'review': GetBuyerCreationResponseDataViewerReviewToJSON(value.review),
	};
}
