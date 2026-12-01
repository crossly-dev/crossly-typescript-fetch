import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmCosmeticBuyCbxResponseDataOwnership {
  id: string;
  acquiredAt: Date;
  merchantId: string;
  subjectId: string;
  paymentRef?: string | null;
  cosmeticId: string;
  retiredAt?: Date | null;
  acquiredVia: string;
  bound: boolean;
  paidCents?: number | null;
  ledgerId?: string | null;
  editionNumber?: number | null;
  retiredReason?: string | null;
  requestRef?: string | null;
}

export function CreateCosmCosmeticBuyCbxResponseDataOwnershipFromJSON(json: any): CreateCosmCosmeticBuyCbxResponseDataOwnership {
  return CreateCosmCosmeticBuyCbxResponseDataOwnershipFromJSONTyped(json, false);
}

export function CreateCosmCosmeticBuyCbxResponseDataOwnershipFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyCbxResponseDataOwnership {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'acquiredAt': (new Date(json['acquiredAt'])),
    'merchantId': json['merchantId'],
    'subjectId': json['subjectId'],
    'paymentRef': !exists(json, 'paymentRef') ? undefined : json['paymentRef'],
    'cosmeticId': json['cosmeticId'],
    'retiredAt': !exists(json, 'retiredAt') ? undefined : (json['retiredAt'] === null ? null : new Date(json['retiredAt'])),
    'acquiredVia': json['acquiredVia'],
    'bound': json['bound'],
    'paidCents': !exists(json, 'paidCents') ? undefined : json['paidCents'],
    'ledgerId': !exists(json, 'ledgerId') ? undefined : json['ledgerId'],
    'editionNumber': !exists(json, 'editionNumber') ? undefined : json['editionNumber'],
    'retiredReason': !exists(json, 'retiredReason') ? undefined : json['retiredReason'],
    'requestRef': !exists(json, 'requestRef') ? undefined : json['requestRef'],
  };
}

export function CreateCosmCosmeticBuyCbxResponseDataOwnershipToJSON(value?: CreateCosmCosmeticBuyCbxResponseDataOwnership | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'acquiredAt': (value.acquiredAt.toISOString()),
    'merchantId': value.merchantId,
    'subjectId': value.subjectId,
    'paymentRef': value.paymentRef,
    'cosmeticId': value.cosmeticId,
    'retiredAt': value.retiredAt === undefined ? undefined : (value.retiredAt === null ? null : value.retiredAt.toISOString()),
    'acquiredVia': value.acquiredVia,
    'bound': value.bound,
    'paidCents': value.paidCents,
    'ledgerId': value.ledgerId,
    'editionNumber': value.editionNumber,
    'retiredReason': value.retiredReason,
    'requestRef': value.requestRef,
  };
}

