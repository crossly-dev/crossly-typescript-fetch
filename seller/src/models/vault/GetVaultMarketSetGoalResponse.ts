import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketSetGoalResponseBasket,
  GetVaultMarketSetGoalResponseBasketFromJSON,
  GetVaultMarketSetGoalResponseBasketFromJSONTyped,
  GetVaultMarketSetGoalResponseBasketToJSON,
} from './GetVaultMarketSetGoalResponseBasket.ts';
import {
  GetVaultMarketSetGoalResponseOptions,
  GetVaultMarketSetGoalResponseOptionsFromJSON,
  GetVaultMarketSetGoalResponseOptionsFromJSONTyped,
  GetVaultMarketSetGoalResponseOptionsToJSON,
} from './GetVaultMarketSetGoalResponseOptions.ts';
import {
  GetVaultMarketSetGoalResponsePieces,
  GetVaultMarketSetGoalResponsePiecesFromJSON,
  GetVaultMarketSetGoalResponsePiecesFromJSONTyped,
  GetVaultMarketSetGoalResponsePiecesToJSON,
} from './GetVaultMarketSetGoalResponsePieces.ts';
import {
  GetVaultMarketSetGoalResponseTarget,
  GetVaultMarketSetGoalResponseTargetFromJSON,
  GetVaultMarketSetGoalResponseTargetFromJSONTyped,
  GetVaultMarketSetGoalResponseTargetToJSON,
} from './GetVaultMarketSetGoalResponseTarget.ts';

export interface GetVaultMarketSetGoalResponse {
  id: string;
  createdAt: string;
  status: GetVaultMarketSetGoalResponseStatusEnum;
  category: string;
  title: string;
  options: GetVaultMarketSetGoalResponseOptions;
  completedAt?: string | null;
  target: GetVaultMarketSetGoalResponseTarget;
  total: number;
  href: string;
  brandSlug: string;
  progress: string;
  missing: number;
  held: number;
  modelSlug: string;
  basket?: GetVaultMarketSetGoalResponseBasket | null;
  pieces: Array<GetVaultMarketSetGoalResponsePieces>;
  complete: boolean;
  setFound: boolean;
  priced: number;
  missingMarkCents: number;
  tooBig: boolean;
  cardSetHref: string;
}

export enum GetVaultMarketSetGoalResponseStatusEnum {
  Active = 'active',
  Archived = 'archived',
  Complete = 'complete'
}

export function GetVaultMarketSetGoalResponseFromJSON(json: any): GetVaultMarketSetGoalResponse {
  return GetVaultMarketSetGoalResponseFromJSONTyped(json, false);
}

export function GetVaultMarketSetGoalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': json['createdAt'],
    'status': json['status'],
    'category': json['category'],
    'title': json['title'],
    'options': GetVaultMarketSetGoalResponseOptionsFromJSON(json['options']),
    'completedAt': !exists(json, 'completedAt') ? undefined : json['completedAt'],
    'target': GetVaultMarketSetGoalResponseTargetFromJSON(json['target']),
    'total': json['total'],
    'href': json['href'],
    'brandSlug': json['brandSlug'],
    'progress': json['progress'],
    'missing': json['missing'],
    'held': json['held'],
    'modelSlug': json['modelSlug'],
    'basket': !exists(json, 'basket') ? undefined : GetVaultMarketSetGoalResponseBasketFromJSON(json['basket']),
    'pieces': ((json['pieces'] as Array<any>).map(GetVaultMarketSetGoalResponsePiecesFromJSON)),
    'complete': json['complete'],
    'setFound': json['setFound'],
    'priced': json['priced'],
    'missingMarkCents': json['missingMarkCents'],
    'tooBig': json['tooBig'],
    'cardSetHref': json['cardSetHref'],
  };
}

export function GetVaultMarketSetGoalResponseToJSON(value?: GetVaultMarketSetGoalResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': value.createdAt,
    'status': value.status,
    'category': value.category,
    'title': value.title,
    'options': GetVaultMarketSetGoalResponseOptionsToJSON(value.options),
    'completedAt': value.completedAt,
    'target': GetVaultMarketSetGoalResponseTargetToJSON(value.target),
    'total': value.total,
    'href': value.href,
    'brandSlug': value.brandSlug,
    'progress': value.progress,
    'missing': value.missing,
    'held': value.held,
    'modelSlug': value.modelSlug,
    'basket': GetVaultMarketSetGoalResponseBasketToJSON(value.basket),
    'pieces': ((value.pieces as Array<any>).map(GetVaultMarketSetGoalResponsePiecesToJSON)),
    'complete': value.complete,
    'setFound': value.setFound,
    'priced': value.priced,
    'missingMarkCents': value.missingMarkCents,
    'tooBig': value.tooBig,
    'cardSetHref': value.cardSetHref,
  };
}

