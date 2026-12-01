export interface CreateListingPlatformRecloneResponse {
	id: string;
	listingId: string;
	platform: string;
	oldExternalId: string;
	newExternalId?: string | null;
	state: CreateListingPlatformRecloneResponseStateEnum;
	endMethod: CreateListingPlatformRecloneResponseEndMethodEnum;
	/** Seller-facing line for awaiting_seller / failed. */
	message?: string | null;
	createdAt: string;
	updatedAt: string;
}
export enum CreateListingPlatformRecloneResponseStateEnum {
	Completed = 'completed',
	Cancelled = 'cancelled',
	Failed = 'failed',
	Ending = 'ending',
	AwaitingSeller = 'awaiting_seller',
	ConfirmingEnd = 'confirming_end',
	Publishing = 'publishing'
}/**
*/
export enum CreateListingPlatformRecloneResponseEndMethodEnum {
	Seller = 'seller',
	Direct = 'direct',
	Relay = 'relay'
}
export function CreateListingPlatformRecloneResponseFromJSON(json: any): CreateListingPlatformRecloneResponse {
	return CreateListingPlatformRecloneResponseFromJSONTyped(json, false);
}
export function CreateListingPlatformRecloneResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPlatformRecloneResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'listingId': json['listingId'],
		'platform': json['platform'],
		'oldExternalId': json['oldExternalId'],
		'newExternalId': json['newExternalId'] ?? undefined,
		'state': json['state'],
		'endMethod': json['endMethod'],
		'message': json['message'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
	};
}
export function CreateListingPlatformRecloneResponseToJSON(value?: CreateListingPlatformRecloneResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'listingId': value.listingId,
		'platform': value.platform,
		'oldExternalId': value.oldExternalId,
		'newExternalId': value.newExternalId,
		'state': value.state,
		'endMethod': value.endMethod,
		'message': value.message,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
	};
}
