import { exists, mapValues } from '../../runtime.ts';
import {
  ListCreatorCreationsItemEarnings,
  ListCreatorCreationsItemEarningsFromJSON,
  ListCreatorCreationsItemEarningsFromJSONTyped,
  ListCreatorCreationsItemEarningsToJSON,
} from './ListCreatorCreationsItemEarnings.ts';
import {
  ListCreatorCreationsItemMint,
  ListCreatorCreationsItemMintFromJSON,
  ListCreatorCreationsItemMintFromJSONTyped,
  ListCreatorCreationsItemMintToJSON,
} from './ListCreatorCreationsItemMint.ts';
import {
  ListCreatorCreationsItemRating,
  ListCreatorCreationsItemRatingFromJSON,
  ListCreatorCreationsItemRatingFromJSONTyped,
  ListCreatorCreationsItemRatingToJSON,
} from './ListCreatorCreationsItemRating.ts';
import {
  NameObject3,
  NameObject3FromJSON,
  NameObject3FromJSONTyped,
  NameObject3ToJSON,
} from '../common/NameObject3.ts';

export interface ListCreatorCreationsItem {
  ref: string;
  format: ListCreatorCreationsItemFormatEnum;
  kind: ListCreatorCreationsItemKindEnum;
  id: string;
  name: string;
  status: ListCreatorCreationsItemStatusEnum;
  collection?: NameObject3 | null;
  rail?: ListCreatorCreationsItemRailEnum;
  priceCents?: number | null;
  priceBaseUnits?: string | null;
  previewImageUrl?: string | null;
  reviewNote?: string | null;
  createdAt: string;
  updatedAt: string;
  earnings: Array<ListCreatorCreationsItemEarnings>;
  rating?: ListCreatorCreationsItemRating | null;
  mint: ListCreatorCreationsItemMint;
  /**
   * The source has an active flag (wearable / decor cosmetics), so it can be paused and resumed.
   */
  canPause: boolean;
  /**
   * The buyer-side catalogue id when it differs from `id` (a template wearable's on-sale colourway).
   */
  listingId?: string | null;
}

export enum ListCreatorCreationsItemFormatEnum {
  Wearable = 'wearable',
  Model = 'model',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card',
  ClassicGame = 'classic_game',
  CardGame = 'card_game'
}/**
*/
export enum ListCreatorCreationsItemKindEnum {
  Item = 'item',
  Decor = 'decor',
  Interactive = 'interactive',
  Card = 'card',
  Game = 'game'
}/**
*/
export enum ListCreatorCreationsItemStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Paused = 'paused',
  InReview = 'in_review',
  ChangesRequested = 'changes_requested',
  Rejected = 'rejected',
  Retired = 'retired'
}/**
*/
export enum ListCreatorCreationsItemRailEnum {
  Cash = 'cash',
  Cosm = 'cosm'
}

export function ListCreatorCreationsItemFromJSON(json: any): ListCreatorCreationsItem {
  return ListCreatorCreationsItemFromJSONTyped(json, false);
}

export function ListCreatorCreationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ref': json['ref'],
    'format': json['format'],
    'kind': json['kind'],
    'id': json['id'],
    'name': json['name'],
    'status': json['status'],
    'collection': !exists(json, 'collection') ? undefined : NameObject3FromJSON(json['collection']),
    'rail': !exists(json, 'rail') ? undefined : json['rail'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'priceBaseUnits': !exists(json, 'priceBaseUnits') ? undefined : json['priceBaseUnits'],
    'previewImageUrl': !exists(json, 'previewImageUrl') ? undefined : json['previewImageUrl'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'earnings': ((json['earnings'] as Array<any>).map(ListCreatorCreationsItemEarningsFromJSON)),
    'rating': !exists(json, 'rating') ? undefined : ListCreatorCreationsItemRatingFromJSON(json['rating']),
    'mint': ListCreatorCreationsItemMintFromJSON(json['mint']),
    'canPause': json['canPause'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
  };
}

export function ListCreatorCreationsItemToJSON(value?: ListCreatorCreationsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ref': value.ref,
    'format': value.format,
    'kind': value.kind,
    'id': value.id,
    'name': value.name,
    'status': value.status,
    'collection': NameObject3ToJSON(value.collection),
    'rail': value.rail,
    'priceCents': value.priceCents,
    'priceBaseUnits': value.priceBaseUnits,
    'previewImageUrl': value.previewImageUrl,
    'reviewNote': value.reviewNote,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'earnings': ((value.earnings as Array<any>).map(ListCreatorCreationsItemEarningsToJSON)),
    'rating': ListCreatorCreationsItemRatingToJSON(value.rating),
    'mint': ListCreatorCreationsItemMintToJSON(value.mint),
    'canPause': value.canPause,
    'listingId': value.listingId,
  };
}

