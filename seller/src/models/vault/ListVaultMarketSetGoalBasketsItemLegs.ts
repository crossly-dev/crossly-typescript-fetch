import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketSetGoalBasketsItemLegs {
  id: string;
  skuId: string;
  title: string;
  bookKey: string;
  markCents?: number | null;
  limitCents: number;
  orderId?: string | null;
  status: ListVaultMarketSetGoalBasketsItemLegsStatusEnum;
  error?: string | null;
  filledCents?: number | null;
}

export enum ListVaultMarketSetGoalBasketsItemLegsStatusEnum {
  Pending = 'pending',
  Cancelled = 'cancelled',
  Rejected = 'rejected',
  Filled = 'filled',
  Working = 'working'
}

export function ListVaultMarketSetGoalBasketsItemLegsFromJSON(json: any): ListVaultMarketSetGoalBasketsItemLegs {
  return ListVaultMarketSetGoalBasketsItemLegsFromJSONTyped(json, false);
}

export function ListVaultMarketSetGoalBasketsItemLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketSetGoalBasketsItemLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'skuId': json['skuId'],
    'title': json['title'],
    'bookKey': json['bookKey'],
    'markCents': !exists(json, 'markCents') ? undefined : json['markCents'],
    'limitCents': json['limitCents'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'filledCents': !exists(json, 'filledCents') ? undefined : json['filledCents'],
  };
}

export function ListVaultMarketSetGoalBasketsItemLegsToJSON(value?: ListVaultMarketSetGoalBasketsItemLegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'skuId': value.skuId,
    'title': value.title,
    'bookKey': value.bookKey,
    'markCents': value.markCents,
    'limitCents': value.limitCents,
    'orderId': value.orderId,
    'status': value.status,
    'error': value.error,
    'filledCents': value.filledCents,
  };
}

