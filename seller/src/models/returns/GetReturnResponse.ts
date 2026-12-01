import { exists } from '../../runtime.ts';
export interface GetReturnResponse {
	id: string;
	createdAt: Date;
	userId: string;
	status: string;
	notes?: string | null;
	assigneeMemberId?: string | null;
	refundAmount?: string | null;
	orderId: string;
	receivedAt?: Date | null;
	reason?: string | null;
	restockedToInventoryItemId?: string | null;
	requestedAt: Date;
	inspectedAt?: Date | null;
	inspectedUnitId?: string | null;
	inspectedIdentifier?: string | null;
	identityCheck: string;
	restockedAt?: Date | null;
	disputeCaseId?: string | null;
	reasonCode?: string | null;
	restockingFeeCents?: number | null;
	refundOnReceipt: boolean;
	refundIssuedAt?: Date | null;
	returnLabelId?: string | null;
	returnLabelUrl?: string | null;
	returnTrackingNumber?: string | null;
	returnCarrier?: string | null;
	returnLabelCostCents?: number | null;
	returnLabelPurchasedAt?: Date | null;
}
export function GetReturnResponseFromJSON(json: any): GetReturnResponse {
	return GetReturnResponseFromJSONTyped(json, false);
}
export function GetReturnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReturnResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'status': json['status'],
		'notes': json['notes'] ?? undefined,
		'assigneeMemberId': json['assigneeMemberId'] ?? undefined,
		'refundAmount': json['refundAmount'] ?? undefined,
		'orderId': json['orderId'],
		'receivedAt': !exists(json, 'receivedAt') ? undefined : (json['receivedAt'] === null ? null : new Date(json['receivedAt'])),
		'reason': json['reason'] ?? undefined,
		'restockedToInventoryItemId': json['restockedToInventoryItemId'] ?? undefined,
		'requestedAt': (new Date(json['requestedAt'])),
		'inspectedAt': !exists(json, 'inspectedAt') ? undefined : (json['inspectedAt'] === null ? null : new Date(json['inspectedAt'])),
		'inspectedUnitId': json['inspectedUnitId'] ?? undefined,
		'inspectedIdentifier': json['inspectedIdentifier'] ?? undefined,
		'identityCheck': json['identityCheck'],
		'restockedAt': !exists(json, 'restockedAt') ? undefined : (json['restockedAt'] === null ? null : new Date(json['restockedAt'])),
		'disputeCaseId': json['disputeCaseId'] ?? undefined,
		'reasonCode': json['reasonCode'] ?? undefined,
		'restockingFeeCents': json['restockingFeeCents'] ?? undefined,
		'refundOnReceipt': json['refundOnReceipt'],
		'refundIssuedAt': !exists(json, 'refundIssuedAt') ? undefined : (json['refundIssuedAt'] === null ? null : new Date(json['refundIssuedAt'])),
		'returnLabelId': json['returnLabelId'] ?? undefined,
		'returnLabelUrl': json['returnLabelUrl'] ?? undefined,
		'returnTrackingNumber': json['returnTrackingNumber'] ?? undefined,
		'returnCarrier': json['returnCarrier'] ?? undefined,
		'returnLabelCostCents': json['returnLabelCostCents'] ?? undefined,
		'returnLabelPurchasedAt': !exists(json, 'returnLabelPurchasedAt') ? undefined : (json['returnLabelPurchasedAt'] === null ? null : new Date(json['returnLabelPurchasedAt'])),
	};
}
export function GetReturnResponseToJSON(value?: GetReturnResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'status': value.status,
		'notes': value.notes,
		'assigneeMemberId': value.assigneeMemberId,
		'refundAmount': value.refundAmount,
		'orderId': value.orderId,
		'receivedAt': value.receivedAt === undefined ? undefined : (value.receivedAt === null ? null : value.receivedAt.toISOString()),
		'reason': value.reason,
		'restockedToInventoryItemId': value.restockedToInventoryItemId,
		'requestedAt': (value.requestedAt.toISOString()),
		'inspectedAt': value.inspectedAt === undefined ? undefined : (value.inspectedAt === null ? null : value.inspectedAt.toISOString()),
		'inspectedUnitId': value.inspectedUnitId,
		'inspectedIdentifier': value.inspectedIdentifier,
		'identityCheck': value.identityCheck,
		'restockedAt': value.restockedAt === undefined ? undefined : (value.restockedAt === null ? null : value.restockedAt.toISOString()),
		'disputeCaseId': value.disputeCaseId,
		'reasonCode': value.reasonCode,
		'restockingFeeCents': value.restockingFeeCents,
		'refundOnReceipt': value.refundOnReceipt,
		'refundIssuedAt': value.refundIssuedAt === undefined ? undefined : (value.refundIssuedAt === null ? null : value.refundIssuedAt.toISOString()),
		'returnLabelId': value.returnLabelId,
		'returnLabelUrl': value.returnLabelUrl,
		'returnTrackingNumber': value.returnTrackingNumber,
		'returnCarrier': value.returnCarrier,
		'returnLabelCostCents': value.returnLabelCostCents,
		'returnLabelPurchasedAt': value.returnLabelPurchasedAt === undefined ? undefined : (value.returnLabelPurchasedAt === null ? null : value.returnLabelPurchasedAt.toISOString()),
	};
}
