import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerWholesaleDropsItem {
  id: string;
  name: string;
  description?: string | null;
  coverImageUrl?: string | null;
  status: string;
  audience: string;
  kind: string;
  depositBps?: number | null;
  shipBy?: string | null;
  balanceNetDays?: number | null;
  perCustomerLimit?: number | null;
  dropAt: Date;
  endsAt?: Date | null;
  sellerUserId: string;
  sellerName?: string | null;
  sellerUsername?: string | null;
  listingCount: number;
}

export function ListBuyerWholesaleDropsItemFromJSON(json: any): ListBuyerWholesaleDropsItem {
  return ListBuyerWholesaleDropsItemFromJSONTyped(json, false);
}

export function ListBuyerWholesaleDropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerWholesaleDropsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'status': json['status'],
    'audience': json['audience'],
    'kind': json['kind'],
    'depositBps': !exists(json, 'depositBps') ? undefined : json['depositBps'],
    'shipBy': !exists(json, 'shipBy') ? undefined : json['shipBy'],
    'balanceNetDays': !exists(json, 'balanceNetDays') ? undefined : json['balanceNetDays'],
    'perCustomerLimit': !exists(json, 'perCustomerLimit') ? undefined : json['perCustomerLimit'],
    'dropAt': (new Date(json['dropAt'])),
    'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
    'sellerUserId': json['sellerUserId'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'sellerUsername': !exists(json, 'sellerUsername') ? undefined : json['sellerUsername'],
    'listingCount': json['listingCount'],
  };
}

export function ListBuyerWholesaleDropsItemToJSON(value?: ListBuyerWholesaleDropsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'status': value.status,
    'audience': value.audience,
    'kind': value.kind,
    'depositBps': value.depositBps,
    'shipBy': value.shipBy,
    'balanceNetDays': value.balanceNetDays,
    'perCustomerLimit': value.perCustomerLimit,
    'dropAt': (value.dropAt.toISOString()),
    'endsAt': value.endsAt === undefined ? undefined : (value.endsAt === null ? null : value.endsAt.toISOString()),
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'sellerUsername': value.sellerUsername,
    'listingCount': value.listingCount,
  };
}

