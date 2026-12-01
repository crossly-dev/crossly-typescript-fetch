import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldGameMineItemFlags,
  ListWorldGameMineItemFlagsFromJSON,
  ListWorldGameMineItemFlagsFromJSONTyped,
  ListWorldGameMineItemFlagsToJSON,
} from './ListWorldGameMineItemFlags.ts';

export interface ListWorldGameMineItem {
  id: string;
  engine: ListWorldGameMineItemEngineEnum;
  name: string;
  status: ListWorldGameMineItemStatusEnum;
  genre?: string | null;
  template?: string | null;
  thumbnailUrl?: string | null;
  /**
   * The game's approved icon-role image (square); null/absent = none set (show the thumbnail).
   */
  iconUrl?: string | null;
  /**
   * null = not live anywhere right now.
   */
  playersNow?: number | null;
  role: ListWorldGameMineItemRoleEnum;
  updatedAt: string;
  createdAt: string;
  flags: ListWorldGameMineItemFlags;
  /**
   * The caller's earned revenue from this game, integer USD cents: the sum of their creator_ledger rows for it
   * (cash rail; reversals are negative rows, paid and unpaid alike). 0 = a 3D world that has earned nothing yet;
   * null = not on the creator ledger (a Classic game) or an api that does not send it. Carnival games earn on the
   * cash rail only (creator_ledger is USD cents), so there is no per-rail split.
   */
  revenueCents?: number | null;
}

export enum ListWorldGameMineItemEngineEnum {
  World = 'world',
  Classic = 'classic'
}/**
*/
export enum ListWorldGameMineItemStatusEnum {
  Draft = 'draft',
  Archived = 'archived',
  Private = 'private',
  Unlisted = 'unlisted',
  Public = 'public',
  InReview = 'in_review',
  ChangesRequested = 'changes_requested',
  Friends = 'friends',
  Deleted = 'deleted'
}/**
*/
export enum ListWorldGameMineItemRoleEnum {
  Owner = 'owner',
  Editor = 'editor',
  Admin = 'admin',
  Scripter = 'scripter',
  Builder = 'builder',
  Tester = 'tester',
  Analyst = 'analyst'
}

export function ListWorldGameMineItemFromJSON(json: any): ListWorldGameMineItem {
  return ListWorldGameMineItemFromJSONTyped(json, false);
}

export function ListWorldGameMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGameMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'engine': json['engine'],
    'name': json['name'],
    'status': json['status'],
    'genre': !exists(json, 'genre') ? undefined : json['genre'],
    'template': !exists(json, 'template') ? undefined : json['template'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'playersNow': !exists(json, 'playersNow') ? undefined : json['playersNow'],
    'role': json['role'],
    'updatedAt': json['updatedAt'],
    'createdAt': json['createdAt'],
    'flags': ListWorldGameMineItemFlagsFromJSON(json['flags']),
    'revenueCents': !exists(json, 'revenueCents') ? undefined : json['revenueCents'],
  };
}

export function ListWorldGameMineItemToJSON(value?: ListWorldGameMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'engine': value.engine,
    'name': value.name,
    'status': value.status,
    'genre': value.genre,
    'template': value.template,
    'thumbnailUrl': value.thumbnailUrl,
    'iconUrl': value.iconUrl,
    'playersNow': value.playersNow,
    'role': value.role,
    'updatedAt': value.updatedAt,
    'createdAt': value.createdAt,
    'flags': ListWorldGameMineItemFlagsToJSON(value.flags),
    'revenueCents': value.revenueCents,
  };
}

