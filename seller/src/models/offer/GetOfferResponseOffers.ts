import { exists, mapValues } from '../../runtime.ts';
export interface GetOfferResponseOffers {
  id: string;
  status: string;
  amountCents: number;
  /**
   * Asking total when the offer was made — what the buyer responded to.
   */
  listedTotalCents?: number | null;
  isBundle: boolean;
  items: Array<{ [key: string]: any; }>;
  message?: string | null;
  parentOfferId?: string | null;
  expiresAt: Date;
  decidedAt?: Date | null;
  /**
   * Set once an accepted offer has actually been paid for.
   */
  consumedAt?: Date | null;
  createdAt: Date;
}

export function GetOfferResponseOffersFromJSON(json: any): GetOfferResponseOffers {
  return GetOfferResponseOffersFromJSONTyped(json, false);
}

export function GetOfferResponseOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOfferResponseOffers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'amountCents': json['amountCents'],
    'listedTotalCents': !exists(json, 'listedTotalCents') ? undefined : json['listedTotalCents'],
    'isBundle': json['isBundle'],
    'items': json['items'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'parentOfferId': !exists(json, 'parentOfferId') ? undefined : json['parentOfferId'],
    'expiresAt': (new Date(json['expiresAt'])),
    'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
    'consumedAt': !exists(json, 'consumedAt') ? undefined : (json['consumedAt'] === null ? null : new Date(json['consumedAt'])),
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function GetOfferResponseOffersToJSON(value?: GetOfferResponseOffers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'amountCents': value.amountCents,
    'listedTotalCents': value.listedTotalCents,
    'isBundle': value.isBundle,
    'items': value.items,
    'message': value.message,
    'parentOfferId': value.parentOfferId,
    'expiresAt': (value.expiresAt.toISOString()),
    'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
    'consumedAt': value.consumedAt === undefined ? undefined : (value.consumedAt === null ? null : value.consumedAt.toISOString()),
    'createdAt': (value.createdAt.toISOString()),
  };
}

