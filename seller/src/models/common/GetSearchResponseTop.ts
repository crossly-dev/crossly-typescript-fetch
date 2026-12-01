import { exists, mapValues } from '../../runtime.ts';
/**
 * The single best hit overall (Enter opens it), or null.
 */
export interface GetSearchResponseTop {
  type: GetSearchResponseTopTypeEnum;
  id: string;
  title: string;
  /**
   * One line under the title: price · status · platform · date, already formatted by the server.
   */
  subtitle?: string | null;
  /**
   * Thumbnail (signed CDN url) or null.
   */
  imageUrl?: string | null;
  /**
   * Platform ids this row is on (ebay, poshmark, …) for the small logos.
   */
  platforms: Array<string>;
  status?: string | null;
  /**
   * Money in cents with currency, when the row has a price/total.
   */
  amountCents?: number | null;
  currency?: string | null;
  /**
   * ISO timestamp the row is "about" (sold at, created at, last message at).
   */
  at?: string | null;
  matched: GetSearchResponseTopMatchedEnum;
  /**
   * In-app path to open it (`/orders/<id>`, `/inventory/<id>`, …). Must be a declared route.
   */
  href: string;
  /**
   * 0–1, higher first. Clients may use it to pick the top hit for Enter.
   */
  score: number;
}

export enum GetSearchResponseTopTypeEnum {
  Sales = 'sales',
  Listings = 'listings',
  Inventory = 'inventory',
  Orders = 'orders',
  Offers = 'offers',
  Conversations = 'conversations',
  Returns = 'returns',
  Customers = 'customers',
  Shipments = 'shipments'
}/**
*/
export enum GetSearchResponseTopMatchedEnum {
  Id = 'id',
  Brand = 'brand',
  Email = 'email',
  Text = 'text',
  Sku = 'sku',
  ListingId = 'listing_id',
  Title = 'title',
  OrderId = 'order_id',
  Url = 'url',
  Buyer = 'buyer',
  Barcode = 'barcode',
  Tracking = 'tracking'
}

export function GetSearchResponseTopFromJSON(json: any): GetSearchResponseTop {
  return GetSearchResponseTopFromJSONTyped(json, false);
}

export function GetSearchResponseTopFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSearchResponseTop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'id': json['id'],
    'title': json['title'],
    'subtitle': !exists(json, 'subtitle') ? undefined : json['subtitle'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'platforms': json['platforms'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
    'at': !exists(json, 'at') ? undefined : json['at'],
    'matched': json['matched'],
    'href': json['href'],
    'score': json['score'],
  };
}

export function GetSearchResponseTopToJSON(value?: GetSearchResponseTop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'id': value.id,
    'title': value.title,
    'subtitle': value.subtitle,
    'imageUrl': value.imageUrl,
    'platforms': value.platforms,
    'status': value.status,
    'amountCents': value.amountCents,
    'currency': value.currency,
    'at': value.at,
    'matched': value.matched,
    'href': value.href,
    'score': value.score,
  };
}

