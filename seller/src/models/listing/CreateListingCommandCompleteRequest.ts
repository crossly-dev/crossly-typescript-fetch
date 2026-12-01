export interface CreateListingCommandCompleteRequest {
	newExternalId?: string;
	platformRefundId?: string;
	amount?: number;
	trackingNumber?: string;
	carrier?: string;
	platformMessageId?: string;
}
export function CreateListingCommandCompleteRequestFromJSON(json: any): CreateListingCommandCompleteRequest {
	return CreateListingCommandCompleteRequestFromJSONTyped(json, false);
}
export function CreateListingCommandCompleteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCommandCompleteRequest {
	if (json == null) return json;
	return {
		'newExternalId': json['newExternalId'] ?? undefined,
		'platformRefundId': json['platformRefundId'] ?? undefined,
		'amount': json['amount'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'platformMessageId': json['platformMessageId'] ?? undefined,
	};
}
export function CreateListingCommandCompleteRequestToJSON(value?: CreateListingCommandCompleteRequest | null): any {
	if (value == null) return value;
	return {
		'newExternalId': value.newExternalId,
		'platformRefundId': value.platformRefundId,
		'amount': value.amount,
		'trackingNumber': value.trackingNumber,
		'carrier': value.carrier,
		'platformMessageId': value.platformMessageId,
	};
}
