import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldGameByGameResponseDataStore {
  id: string;
  kind: GetWorldGameByGameResponseDataStoreKindEnum;
  name: string;
  description: string;
  iconUrl?: string | null;
  priceCents: number;
  currency: string;
  recurring: boolean;
  /**
   * A paid random item: its odds are on the checkout sheet before paying.
   */
  paidRandom: boolean;
  /**
   * Signed in: you already own it (passes, subscriptions, entry).
   */
  owned: boolean;
}

export enum GetWorldGameByGameResponseDataStoreKindEnum {
  Product = 'product',
  Pass = 'pass',
  Subscription = 'subscription',
  PrivateServer = 'private_server',
  PaidAccess = 'paid_access'
}

export function GetWorldGameByGameResponseDataStoreFromJSON(json: any): GetWorldGameByGameResponseDataStore {
  return GetWorldGameByGameResponseDataStoreFromJSONTyped(json, false);
}

export function GetWorldGameByGameResponseDataStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseDataStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'name': json['name'],
    'description': json['description'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'priceCents': json['priceCents'],
    'currency': json['currency'],
    'recurring': json['recurring'],
    'paidRandom': json['paidRandom'],
    'owned': json['owned'],
  };
}

export function GetWorldGameByGameResponseDataStoreToJSON(value?: GetWorldGameByGameResponseDataStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'name': value.name,
    'description': value.description,
    'iconUrl': value.iconUrl,
    'priceCents': value.priceCents,
    'currency': value.currency,
    'recurring': value.recurring,
    'paidRandom': value.paidRandom,
    'owned': value.owned,
  };
}

