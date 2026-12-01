import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldMeSubscriptionsItem {
  id: string;
  experienceId: string;
  productId: string;
  productName: string;
  kind: string;
  status: string;
  priceCents: number;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  graceUntil?: string | null;
}

export function ListWorldMeSubscriptionsItemFromJSON(json: any): ListWorldMeSubscriptionsItem {
  return ListWorldMeSubscriptionsItemFromJSONTyped(json, false);
}

export function ListWorldMeSubscriptionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldMeSubscriptionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'productId': json['productId'],
    'productName': json['productName'],
    'kind': json['kind'],
    'status': json['status'],
    'priceCents': json['priceCents'],
    'currentPeriodEnd': json['currentPeriodEnd'],
    'cancelAtPeriodEnd': json['cancelAtPeriodEnd'],
    'graceUntil': !exists(json, 'graceUntil') ? undefined : json['graceUntil'],
  };
}

export function ListWorldMeSubscriptionsItemToJSON(value?: ListWorldMeSubscriptionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'productId': value.productId,
    'productName': value.productName,
    'kind': value.kind,
    'status': value.status,
    'priceCents': value.priceCents,
    'currentPeriodEnd': value.currentPeriodEnd,
    'cancelAtPeriodEnd': value.cancelAtPeriodEnd,
    'graceUntil': value.graceUntil,
  };
}

