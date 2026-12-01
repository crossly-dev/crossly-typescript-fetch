import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleDropRequest {
  status?: UpdateWholesaleDropRequestStatusEnum;
  name?: string;
  description?: string | null;
  coverImageUrl?: string | null;
  dropAt?: string;
  endsAt?: string | null;
  audience?: UpdateWholesaleDropRequestAudienceEnum;
  audienceCatalogId?: string | null;
  depositBps?: number | null;
  shipBy?: string | null;
  balanceNetDays?: number | null;
  perCustomerLimit?: number | null;
  /**
   * Master listing ids (the seller's listings); each must be on Crossly.
   */
  listingIds?: Array<string>;
  /**
   * Or the Crossly listing rows (platform listing ids, as the Hub's inventory picker has them).
   */
  platformListingIds?: Array<string>;
}

export enum UpdateWholesaleDropRequestStatusEnum {
  Draft = 'draft',
  Cancelled = 'cancelled',
  Scheduled = 'scheduled'
}/**
*/
export enum UpdateWholesaleDropRequestAudienceEnum {
  Catalog = 'catalog',
  Trade = 'trade'
}

export function UpdateWholesaleDropRequestFromJSON(json: any): UpdateWholesaleDropRequest {
  return UpdateWholesaleDropRequestFromJSONTyped(json, false);
}

export function UpdateWholesaleDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleDropRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': !exists(json, 'status') ? undefined : json['status'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'dropAt': !exists(json, 'dropAt') ? undefined : json['dropAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'audience': !exists(json, 'audience') ? undefined : json['audience'],
    'audienceCatalogId': !exists(json, 'audienceCatalogId') ? undefined : json['audienceCatalogId'],
    'depositBps': !exists(json, 'depositBps') ? undefined : json['depositBps'],
    'shipBy': !exists(json, 'shipBy') ? undefined : json['shipBy'],
    'balanceNetDays': !exists(json, 'balanceNetDays') ? undefined : json['balanceNetDays'],
    'perCustomerLimit': !exists(json, 'perCustomerLimit') ? undefined : json['perCustomerLimit'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'platformListingIds': !exists(json, 'platformListingIds') ? undefined : json['platformListingIds'],
  };
}

export function UpdateWholesaleDropRequestToJSON(value?: UpdateWholesaleDropRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'name': value.name,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'dropAt': value.dropAt,
    'endsAt': value.endsAt,
    'audience': value.audience,
    'audienceCatalogId': value.audienceCatalogId,
    'depositBps': value.depositBps,
    'shipBy': value.shipBy,
    'balanceNetDays': value.balanceNetDays,
    'perCustomerLimit': value.perCustomerLimit,
    'listingIds': value.listingIds,
    'platformListingIds': value.platformListingIds,
  };
}

