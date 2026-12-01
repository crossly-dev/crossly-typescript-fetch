import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketDealerApplyResponse {
  userId: string;
  status: string;
  businessName?: string | null;
  note?: string | null;
  maxNotionalCents?: number | null;
  maxOpenOrders?: number | null;
  appliedAt: string;
  approvedAt?: string | null;
  revokedAt?: string | null;
  revokeReason?: string | null;
}

export function CreateVaultMarketDealerApplyResponseFromJSON(json: any): CreateVaultMarketDealerApplyResponse {
  return CreateVaultMarketDealerApplyResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketDealerApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDealerApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'status': json['status'],
    'businessName': !exists(json, 'businessName') ? undefined : json['businessName'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'maxNotionalCents': !exists(json, 'maxNotionalCents') ? undefined : json['maxNotionalCents'],
    'maxOpenOrders': !exists(json, 'maxOpenOrders') ? undefined : json['maxOpenOrders'],
    'appliedAt': json['appliedAt'],
    'approvedAt': !exists(json, 'approvedAt') ? undefined : json['approvedAt'],
    'revokedAt': !exists(json, 'revokedAt') ? undefined : json['revokedAt'],
    'revokeReason': !exists(json, 'revokeReason') ? undefined : json['revokeReason'],
  };
}

export function CreateVaultMarketDealerApplyResponseToJSON(value?: CreateVaultMarketDealerApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'status': value.status,
    'businessName': value.businessName,
    'note': value.note,
    'maxNotionalCents': value.maxNotionalCents,
    'maxOpenOrders': value.maxOpenOrders,
    'appliedAt': value.appliedAt,
    'approvedAt': value.approvedAt,
    'revokedAt': value.revokedAt,
    'revokeReason': value.revokeReason,
  };
}

