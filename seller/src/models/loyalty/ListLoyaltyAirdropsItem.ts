export interface ListLoyaltyAirdropsItem {
	id: string;
	grantId: string;
	buyerUserId: string;
	buyerName?: string | null;
	collectionId: string;
	quantity: number;
	status: ListLoyaltyAirdropsItemStatusEnum;
	chain?: string | null;
	recipient?: string | null;
	launchId?: string | null;
	txHash?: string | null;
	signatures: Array<string>;
	attempts: number;
	checks: number;
	error?: string | null;
	createdAt: string;
	submittedAt?: string | null;
	sentAt?: string | null;
}
export enum ListLoyaltyAirdropsItemStatusEnum {
	Cancelled = 'cancelled',
	Sent = 'sent',
	Failed = 'failed',
	Queued = 'queued',
	Submitted = 'submitted'
}
export function ListLoyaltyAirdropsItemFromJSON(json: any): ListLoyaltyAirdropsItem {
	return ListLoyaltyAirdropsItemFromJSONTyped(json, false);
}
export function ListLoyaltyAirdropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyAirdropsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'grantId': json['grantId'],
		'buyerUserId': json['buyerUserId'],
		'buyerName': json['buyerName'] ?? undefined,
		'collectionId': json['collectionId'],
		'quantity': json['quantity'],
		'status': json['status'],
		'chain': json['chain'] ?? undefined,
		'recipient': json['recipient'] ?? undefined,
		'launchId': json['launchId'] ?? undefined,
		'txHash': json['txHash'] ?? undefined,
		'signatures': json['signatures'],
		'attempts': json['attempts'],
		'checks': json['checks'],
		'error': json['error'] ?? undefined,
		'createdAt': json['createdAt'],
		'submittedAt': json['submittedAt'] ?? undefined,
		'sentAt': json['sentAt'] ?? undefined,
	};
}
export function ListLoyaltyAirdropsItemToJSON(value?: ListLoyaltyAirdropsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'grantId': value.grantId,
		'buyerUserId': value.buyerUserId,
		'buyerName': value.buyerName,
		'collectionId': value.collectionId,
		'quantity': value.quantity,
		'status': value.status,
		'chain': value.chain,
		'recipient': value.recipient,
		'launchId': value.launchId,
		'txHash': value.txHash,
		'signatures': value.signatures,
		'attempts': value.attempts,
		'checks': value.checks,
		'error': value.error,
		'createdAt': value.createdAt,
		'submittedAt': value.submittedAt,
		'sentAt': value.sentAt,
	};
}
