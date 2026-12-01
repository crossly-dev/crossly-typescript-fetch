import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerAuctionsItem {
  title: string;
  bidCount: number;
  leading: boolean;
  paid: boolean;
  slug?: string | null;
  thumbnail?: string | null;
  endsAt?: string | null;
  status?: string | null;
  /**
   * Current high bid, in cents.
   */
  currentCents?: number | null;
  /**
   * Your highest maximum (proxy) bid, in cents.
   */
  myMaxCents?: number | null;
  /**
   * Hammer price once the auction closed, in cents.
   */
  winningCents?: number | null;
}

export function ListBuyerAuctionsItemFromJSON(json: any): ListBuyerAuctionsItem {
  return ListBuyerAuctionsItemFromJSONTyped(json, false);
}

export function ListBuyerAuctionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerAuctionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'bidCount': json['bidCount'],
    'leading': json['leading'],
    'paid': json['paid'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'currentCents': !exists(json, 'currentCents') ? undefined : json['currentCents'],
    'myMaxCents': !exists(json, 'myMaxCents') ? undefined : json['myMaxCents'],
    'winningCents': !exists(json, 'winningCents') ? undefined : json['winningCents'],
  };
}

export function ListBuyerAuctionsItemToJSON(value?: ListBuyerAuctionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'bidCount': value.bidCount,
    'leading': value.leading,
    'paid': value.paid,
    'slug': value.slug,
    'thumbnail': value.thumbnail,
    'endsAt': value.endsAt,
    'status': value.status,
    'currentCents': value.currentCents,
    'myMaxCents': value.myMaxCents,
    'winningCents': value.winningCents,
  };
}

