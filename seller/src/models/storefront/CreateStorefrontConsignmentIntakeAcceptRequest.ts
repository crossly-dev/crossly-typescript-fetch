import { exists } from '../../runtime.ts';
import { CreateStorefrontConsignmentIntakeAcceptRequestItems, CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSON, CreateStorefrontConsignmentIntakeAcceptRequestItemsToJSON } from './CreateStorefrontConsignmentIntakeAcceptRequestItems.ts';
export interface CreateStorefrontConsignmentIntakeAcceptRequest {
	/** An existing consignor; omitted = a new one from the submitter's name and email, on the store's default terms. */
	consignorId?: string;
	/** One inventory item per entry; omitted = `itemCount` items titled from the description. */
	items?: Array<CreateStorefrontConsignmentIntakeAcceptRequestItems>;
	/** Start a Magic List AI draft for each item that has photos (default true). */
	magicDraft?: boolean;
}
export function CreateStorefrontConsignmentIntakeAcceptRequestFromJSON(json: any): CreateStorefrontConsignmentIntakeAcceptRequest {
	return CreateStorefrontConsignmentIntakeAcceptRequestFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentIntakeAcceptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentIntakeAcceptRequest {
	if (json == null) return json;
	return {
		'consignorId': json['consignorId'] ?? undefined,
		'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(CreateStorefrontConsignmentIntakeAcceptRequestItemsFromJSON)),
		'magicDraft': json['magicDraft'] ?? undefined,
	};
}
export function CreateStorefrontConsignmentIntakeAcceptRequestToJSON(value?: CreateStorefrontConsignmentIntakeAcceptRequest | null): any {
	if (value == null) return value;
	return {
		'consignorId': value.consignorId,
		'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(CreateStorefrontConsignmentIntakeAcceptRequestItemsToJSON)),
		'magicDraft': value.magicDraft,
	};
}
