export interface CreateStoreCreditResponseDataEntry {
	id: string;
	deltaCents: number;
	reason: CreateStoreCreditResponseDataEntryReasonEnum;
	refType?: string | null;
	refId?: string | null;
	remainingCents: number;
	expiresAt?: string | null;
	note?: string | null;
	createdBy?: string | null;
	createdAt: string;
}
export enum CreateStoreCreditResponseDataEntryReasonEnum {
	GiftCard = 'gift_card',
	Return = 'return',
	Expiry = 'expiry',
	LoyaltyReward = 'loyalty_reward',
	Goodwill = 'goodwill',
	OrderSpend = 'order_spend',
	OrderRefund = 'order_refund',
	Adjust = 'adjust'
}
export function CreateStoreCreditResponseDataEntryFromJSON(json: any): CreateStoreCreditResponseDataEntry {
	return CreateStoreCreditResponseDataEntryFromJSONTyped(json, false);
}
export function CreateStoreCreditResponseDataEntryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreCreditResponseDataEntry {
	if (json == null) return json;
	return {
		'id': json['id'],
		'deltaCents': json['deltaCents'],
		'reason': json['reason'],
		'refType': json['refType'] ?? undefined,
		'refId': json['refId'] ?? undefined,
		'remainingCents': json['remainingCents'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'note': json['note'] ?? undefined,
		'createdBy': json['createdBy'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function CreateStoreCreditResponseDataEntryToJSON(value?: CreateStoreCreditResponseDataEntry | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'deltaCents': value.deltaCents,
		'reason': value.reason,
		'refType': value.refType,
		'refId': value.refId,
		'remainingCents': value.remainingCents,
		'expiresAt': value.expiresAt,
		'note': value.note,
		'createdBy': value.createdBy,
		'createdAt': value.createdAt,
	};
}
