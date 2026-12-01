import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleDropRequest {
  name: string;
  dropAt: string;
  audience: CreateWholesaleDropRequestAudienceEnum;
  kind?: CreateWholesaleDropRequestKindEnum;
  description?: string | null;
  coverImageUrl?: string | null;
  endsAt?: string | null;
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

export enum CreateWholesaleDropRequestAudienceEnum {
  Catalog = 'catalog',
  Trade = 'trade'
}/**
*/
export enum CreateWholesaleDropRequestKindEnum {
  Release = 'release',
  Prebook = 'prebook'
}

export function CreateWholesaleDropRequestFromJSON(json: any): CreateWholesaleDropRequest {
  return CreateWholesaleDropRequestFromJSONTyped(json, false);
}

export function CreateWholesaleDropRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleDropRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'dropAt': json['dropAt'],
    'audience': json['audience'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'audienceCatalogId': !exists(json, 'audienceCatalogId') ? undefined : json['audienceCatalogId'],
    'depositBps': !exists(json, 'depositBps') ? undefined : json['depositBps'],
    'shipBy': !exists(json, 'shipBy') ? undefined : json['shipBy'],
    'balanceNetDays': !exists(json, 'balanceNetDays') ? undefined : json['balanceNetDays'],
    'perCustomerLimit': !exists(json, 'perCustomerLimit') ? undefined : json['perCustomerLimit'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'platformListingIds': !exists(json, 'platformListingIds') ? undefined : json['platformListingIds'],
  };
}

export function CreateWholesaleDropRequestToJSON(value?: CreateWholesaleDropRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'dropAt': value.dropAt,
    'audience': value.audience,
    'kind': value.kind,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'endsAt': value.endsAt,
    'audienceCatalogId': value.audienceCatalogId,
    'depositBps': value.depositBps,
    'shipBy': value.shipBy,
    'balanceNetDays': value.balanceNetDays,
    'perCustomerLimit': value.perCustomerLimit,
    'listingIds': value.listingIds,
    'platformListingIds': value.platformListingIds,
  };
}

