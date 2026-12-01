export interface GetShopLimitResponseDataPendingRequest {
	id: string;
	status: GetShopLimitResponseDataPendingRequestStatusEnum;
	requestedListings?: number | null;
	requestedValueCents?: number | null;
	reason: string;
	/** The limit granted (approved only). */
	grantedListings?: number | null;
	grantedValueCents?: number | null;
	autoApproved: boolean;
	/** Staff's note to the seller (approved or declined). */
	decisionNote?: string | null;
	createdAt: string;
	decidedAt?: string | null;
}
export enum GetShopLimitResponseDataPendingRequestStatusEnum {
	Pending = 'pending',
	Cancelled = 'cancelled',
	Declined = 'declined',
	Approved = 'approved'
}
export function GetShopLimitResponseDataPendingRequestFromJSON(json: any): GetShopLimitResponseDataPendingRequest {
	return GetShopLimitResponseDataPendingRequestFromJSONTyped(json, false);
}
export function GetShopLimitResponseDataPendingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShopLimitResponseDataPendingRequest {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'requestedListings': json['requestedListings'] ?? undefined,
		'requestedValueCents': json['requestedValueCents'] ?? undefined,
		'reason': json['reason'],
		'grantedListings': json['grantedListings'] ?? undefined,
		'grantedValueCents': json['grantedValueCents'] ?? undefined,
		'autoApproved': json['autoApproved'],
		'decisionNote': json['decisionNote'] ?? undefined,
		'createdAt': json['createdAt'],
		'decidedAt': json['decidedAt'] ?? undefined,
	};
}
export function GetShopLimitResponseDataPendingRequestToJSON(value?: GetShopLimitResponseDataPendingRequest | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'requestedListings': value.requestedListings,
		'requestedValueCents': value.requestedValueCents,
		'reason': value.reason,
		'grantedListings': value.grantedListings,
		'grantedValueCents': value.grantedValueCents,
		'autoApproved': value.autoApproved,
		'decisionNote': value.decisionNote,
		'createdAt': value.createdAt,
		'decidedAt': value.decidedAt,
	};
}
