import { exists, mapValues } from '../../runtime.ts';
export interface GetCustomerResolveResponseOpenOffers {
  id: string;
  platform: string;
  amountCents: number;
  counterCents?: number | null;
  status: GetCustomerResolveResponseOpenOffersStatusEnum;
  listingId?: string | null;
  receivedAt: string;
  expiresAt?: string | null;
}

export enum GetCustomerResolveResponseOpenOffersStatusEnum {
  Open = 'open',
  Countered = 'countered'
}

export function GetCustomerResolveResponseOpenOffersFromJSON(json: any): GetCustomerResolveResponseOpenOffers {
  return GetCustomerResolveResponseOpenOffersFromJSONTyped(json, false);
}

export function GetCustomerResolveResponseOpenOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseOpenOffers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'platform': json['platform'],
    'amountCents': json['amountCents'],
    'counterCents': !exists(json, 'counterCents') ? undefined : json['counterCents'],
    'status': json['status'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'receivedAt': json['receivedAt'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
  };
}

export function GetCustomerResolveResponseOpenOffersToJSON(value?: GetCustomerResolveResponseOpenOffers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'platform': value.platform,
    'amountCents': value.amountCents,
    'counterCents': value.counterCents,
    'status': value.status,
    'listingId': value.listingId,
    'receivedAt': value.receivedAt,
    'expiresAt': value.expiresAt,
  };
}

