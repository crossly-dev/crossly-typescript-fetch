import { exists, mapValues } from '../../runtime.ts';
import {
  ListDropMineItemListings,
  ListDropMineItemListingsFromJSON,
  ListDropMineItemListingsFromJSONTyped,
  ListDropMineItemListingsToJSON,
} from './ListDropMineItemListings.ts';
import {
  ListDropMineItemSeller,
  ListDropMineItemSellerFromJSON,
  ListDropMineItemSellerFromJSONTyped,
  ListDropMineItemSellerToJSON,
} from './ListDropMineItemSeller.ts';
import {
  ListDropMineItemStreet,
  ListDropMineItemStreetFromJSON,
  ListDropMineItemStreetFromJSONTyped,
  ListDropMineItemStreetToJSON,
} from './ListDropMineItemStreet.ts';

export interface GetDropResponseDrop {
  id: string;
  title: string;
  status: GetDropResponseDropStatusEnum;
  units: number;
  eligibility: GetDropResponseDropEligibilityEnum;
  opensLineAt: string;
  releaseAt: string;
  /**
   * sha256(seed), hex; null until the line opens.
   */
  seedHash?: string | null;
  /**
   * Revealed at release.
   */
  seed?: string | null;
  drawVersion: string;
  entries: number;
  /**
   * Sorted entry ids and the draw order, after release (capped; `truncated` says so).
   */
  entryIds?: Array<string> | null;
  order?: Array<string> | null;
  truncated: boolean;
  claimed: number;
  seller: ListDropMineItemSeller;
  listings: Array<ListDropMineItemListings>;
  street?: ListDropMineItemStreet | null;
}

export enum GetDropResponseDropStatusEnum {
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  Closed = 'closed',
  LineOpen = 'line_open',
  Released = 'released'
}/**
*/
export enum GetDropResponseDropEligibilityEnum {
  Verified = 'verified',
  SignedIn = 'signed_in'
}

export function GetDropResponseDropFromJSON(json: any): GetDropResponseDrop {
  return GetDropResponseDropFromJSONTyped(json, false);
}

export function GetDropResponseDropFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDropResponseDrop {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'status': json['status'],
    'units': json['units'],
    'eligibility': json['eligibility'],
    'opensLineAt': json['opensLineAt'],
    'releaseAt': json['releaseAt'],
    'seedHash': !exists(json, 'seedHash') ? undefined : json['seedHash'],
    'seed': !exists(json, 'seed') ? undefined : json['seed'],
    'drawVersion': json['drawVersion'],
    'entries': json['entries'],
    'entryIds': !exists(json, 'entryIds') ? undefined : json['entryIds'],
    'order': !exists(json, 'order') ? undefined : json['order'],
    'truncated': json['truncated'],
    'claimed': json['claimed'],
    'seller': ListDropMineItemSellerFromJSON(json['seller']),
    'listings': ((json['listings'] as Array<any>).map(ListDropMineItemListingsFromJSON)),
    'street': !exists(json, 'street') ? undefined : ListDropMineItemStreetFromJSON(json['street']),
  };
}

export function GetDropResponseDropToJSON(value?: GetDropResponseDrop | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'status': value.status,
    'units': value.units,
    'eligibility': value.eligibility,
    'opensLineAt': value.opensLineAt,
    'releaseAt': value.releaseAt,
    'seedHash': value.seedHash,
    'seed': value.seed,
    'drawVersion': value.drawVersion,
    'entries': value.entries,
    'entryIds': value.entryIds,
    'order': value.order,
    'truncated': value.truncated,
    'claimed': value.claimed,
    'seller': ListDropMineItemSellerToJSON(value.seller),
    'listings': ((value.listings as Array<any>).map(ListDropMineItemListingsToJSON)),
    'street': ListDropMineItemStreetToJSON(value.street),
  };
}

