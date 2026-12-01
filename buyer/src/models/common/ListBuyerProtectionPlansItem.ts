import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerProtectionPlansItem {
  id: string;
  purchaseId?: string | null;
  status: string;
  title: string;
  termMonths?: number | null;
  coverage?: string | null;
  termsUrl?: string | null;
  priceCents: number;
  refundCents?: number | null;
  contractId?: string | null;
  itemTitle?: string | null;
  createdAt: string;
}

export function ListBuyerProtectionPlansItemFromJSON(json: any): ListBuyerProtectionPlansItem {
  return ListBuyerProtectionPlansItemFromJSONTyped(json, false);
}

export function ListBuyerProtectionPlansItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerProtectionPlansItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'purchaseId': !exists(json, 'purchaseId') ? undefined : json['purchaseId'],
    'status': json['status'],
    'title': json['title'],
    'termMonths': !exists(json, 'termMonths') ? undefined : json['termMonths'],
    'coverage': !exists(json, 'coverage') ? undefined : json['coverage'],
    'termsUrl': !exists(json, 'termsUrl') ? undefined : json['termsUrl'],
    'priceCents': json['priceCents'],
    'refundCents': !exists(json, 'refundCents') ? undefined : json['refundCents'],
    'contractId': !exists(json, 'contractId') ? undefined : json['contractId'],
    'itemTitle': !exists(json, 'itemTitle') ? undefined : json['itemTitle'],
    'createdAt': json['createdAt'],
  };
}

export function ListBuyerProtectionPlansItemToJSON(value?: ListBuyerProtectionPlansItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'purchaseId': value.purchaseId,
    'status': value.status,
    'title': value.title,
    'termMonths': value.termMonths,
    'coverage': value.coverage,
    'termsUrl': value.termsUrl,
    'priceCents': value.priceCents,
    'refundCents': value.refundCents,
    'contractId': value.contractId,
    'itemTitle': value.itemTitle,
    'createdAt': value.createdAt,
  };
}

