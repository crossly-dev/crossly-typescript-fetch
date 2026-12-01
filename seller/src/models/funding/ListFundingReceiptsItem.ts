export interface ListFundingReceiptsItem {
	id: string;
	use: string;
	subjectType: string;
	subjectRef?: string | null;
	idempotencyKey: string;
	amountCents: number;
	chargedCents: number;
	drawId?: string | null;
	status: ListFundingReceiptsItemStatusEnum;
	error?: string | null;
	memo?: string | null;
	actorUserId?: string | null;
	createdAt: string;
	paidAt?: string | null;
}
export enum ListFundingReceiptsItemStatusEnum {
	Pending = 'pending',
	Failed = 'failed',
	Paid = 'paid'
}
export function ListFundingReceiptsItemFromJSON(json: any): ListFundingReceiptsItem {
	return ListFundingReceiptsItemFromJSONTyped(json, false);
}
export function ListFundingReceiptsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListFundingReceiptsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'use': json['use'],
		'subjectType': json['subjectType'],
		'subjectRef': json['subjectRef'] ?? undefined,
		'idempotencyKey': json['idempotencyKey'],
		'amountCents': json['amountCents'],
		'chargedCents': json['chargedCents'],
		'drawId': json['drawId'] ?? undefined,
		'status': json['status'],
		'error': json['error'] ?? undefined,
		'memo': json['memo'] ?? undefined,
		'actorUserId': json['actorUserId'] ?? undefined,
		'createdAt': json['createdAt'],
		'paidAt': json['paidAt'] ?? undefined,
	};
}
export function ListFundingReceiptsItemToJSON(value?: ListFundingReceiptsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'use': value.use,
		'subjectType': value.subjectType,
		'subjectRef': value.subjectRef,
		'idempotencyKey': value.idempotencyKey,
		'amountCents': value.amountCents,
		'chargedCents': value.chargedCents,
		'drawId': value.drawId,
		'status': value.status,
		'error': value.error,
		'memo': value.memo,
		'actorUserId': value.actorUserId,
		'createdAt': value.createdAt,
		'paidAt': value.paidAt,
	};
}
