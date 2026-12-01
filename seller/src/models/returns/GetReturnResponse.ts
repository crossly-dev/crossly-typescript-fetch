import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'status': json['status'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
    'refundAmount': !exists(json, 'refundAmount') ? undefined : json['refundAmount'],
    'orderId': json['orderId'],
    'receivedAt': !exists(json, 'receivedAt') ? undefined : (json['receivedAt'] === null ? null : new Date(json['receivedAt'])),
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'restockedToInventoryItemId': !exists(json, 'restockedToInventoryItemId') ? undefined : json['restockedToInventoryItemId'],
    'requestedAt': (new Date(json['requestedAt'])),
    'inspectedAt': !exists(json, 'inspectedAt') ? undefined : (json['inspectedAt'] === null ? null : new Date(json['inspectedAt'])),
    'inspectedUnitId': !exists(json, 'inspectedUnitId') ? undefined : json['inspectedUnitId'],
    'inspectedIdentifier': !exists(json, 'inspectedIdentifier') ? undefined : json['inspectedIdentifier'],
    'identityCheck': json['identityCheck'],
    'restockedAt': !exists(json, 'restockedAt') ? undefined : (json['restockedAt'] === null ? null : new Date(json['restockedAt'])),
    'disputeCaseId': !exists(json, 'disputeCaseId') ? undefined : json['disputeCaseId'],
    'reasonCode': !exists(json, 'reasonCode') ? undefined : json['reasonCode'],
    'restockingFeeCents': !exists(json, 'restockingFeeCents') ? undefined : json['restockingFeeCents'],
    'refundOnReceipt': json['refundOnReceipt'],
    'refundIssuedAt': !exists(json, 'refundIssuedAt') ? undefined : (json['refundIssuedAt'] === null ? null : new Date(json['refundIssuedAt'])),
    'returnLabelId': !exists(json, 'returnLabelId') ? undefined : json['returnLabelId'],
    'returnLabelUrl': !exists(json, 'returnLabelUrl') ? undefined : json['returnLabelUrl'],
    'returnTrackingNumber': !exists(json, 'returnTrackingNumber') ? undefined : json['returnTrackingNumber'],
    'returnCarrier': !exists(json, 'returnCarrier') ? undefined : json['returnCarrier'],
    'returnLabelCostCents': !exists(json, 'returnLabelCostCents') ? undefined : json['returnLabelCostCents'],
    'returnLabelPurchasedAt': !exists(json, 'returnLabelPurchasedAt') ? undefined : (json['returnLabelPurchasedAt'] === null ? null : new Date(json['returnLabelPurchasedAt'])),
  };
}

export function GetReturnResponseToJSON(value?: GetReturnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

