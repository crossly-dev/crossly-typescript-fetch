export interface ListCosmWithdrawalsItem {
	id: string;
	baseUnits: string;
	destinationAddress: string;
	status: string;
	signature?: string | null;
	failureReason?: string | null;
	requestedAt: string;
	resolvedAt?: string | null;
}
export function ListCosmWithdrawalsItemFromJSON(json: any): ListCosmWithdrawalsItem {
	return ListCosmWithdrawalsItemFromJSONTyped(json, false);
}
export function ListCosmWithdrawalsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmWithdrawalsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'baseUnits': json['baseUnits'],
		'destinationAddress': json['destinationAddress'],
		'status': json['status'],
		'signature': json['signature'] ?? undefined,
		'failureReason': json['failureReason'] ?? undefined,
		'requestedAt': json['requestedAt'],
		'resolvedAt': json['resolvedAt'] ?? undefined,
	};
}
export function ListCosmWithdrawalsItemToJSON(value?: ListCosmWithdrawalsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'baseUnits': value.baseUnits,
		'destinationAddress': value.destinationAddress,
		'status': value.status,
		'signature': value.signature,
		'failureReason': value.failureReason,
		'requestedAt': value.requestedAt,
		'resolvedAt': value.resolvedAt,
	};
}
