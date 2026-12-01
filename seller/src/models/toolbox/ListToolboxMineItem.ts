import { exists, mapValues } from '../../runtime.ts';
import {
  AverageCount,
  AverageCountFromJSON,
  AverageCountFromJSONTyped,
  AverageCountToJSON,
} from '../common/AverageCount.ts';
import {
  ListToolboxMineItemLatestVersion,
  ListToolboxMineItemLatestVersionFromJSON,
  ListToolboxMineItemLatestVersionFromJSONTyped,
  ListToolboxMineItemLatestVersionToJSON,
} from './ListToolboxMineItemLatestVersion.ts';
import {
  ListWorldTransferRequestsItemFrom,
  ListWorldTransferRequestsItemFromFromJSON,
  ListWorldTransferRequestsItemFromFromJSONTyped,
  ListWorldTransferRequestsItemFromToJSON,
} from '../world/ListWorldTransferRequestsItemFrom.ts';

export interface ListToolboxMineItem {
  status: string;
  latestVersion?: ListToolboxMineItemLatestVersion | null;
  /**
   * Author's credited total from creator_ledger (80% of net, after refunds).
   */
  earningsCents: number;
  id: string;
  kind: ListToolboxMineItemKindEnum;
  name: string;
  description: string;
  tags: Array<string>;
  priceCents: number;
  author: ListWorldTransferRequestsItemFrom;
  installs: number;
  rating: AverageCount;
  thumbnailUrl?: string | null;
  /**
   * Live version number (0 while the first is in review).
   */
  version: number;
  updatedAt: string;
  /**
   * May the viewer insert it: free, theirs, or licensed.
   */
  owned: boolean;
}

export enum ListToolboxMineItemKindEnum {
  Package = 'package',
  Image = 'image',
  Model = 'model',
  Script = 'script',
  Sound = 'sound',
  Animation = 'animation'
}

export function ListToolboxMineItemFromJSON(json: any): ListToolboxMineItem {
  return ListToolboxMineItemFromJSONTyped(json, false);
}

export function ListToolboxMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'latestVersion': !exists(json, 'latestVersion') ? undefined : ListToolboxMineItemLatestVersionFromJSON(json['latestVersion']),
    'earningsCents': json['earningsCents'],
    'id': json['id'],
    'kind': json['kind'],
    'name': json['name'],
    'description': json['description'],
    'tags': json['tags'],
    'priceCents': json['priceCents'],
    'author': ListWorldTransferRequestsItemFromFromJSON(json['author']),
    'installs': json['installs'],
    'rating': AverageCountFromJSON(json['rating']),
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'version': json['version'],
    'updatedAt': json['updatedAt'],
    'owned': json['owned'],
  };
}

export function ListToolboxMineItemToJSON(value?: ListToolboxMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'latestVersion': ListToolboxMineItemLatestVersionToJSON(value.latestVersion),
    'earningsCents': value.earningsCents,
    'id': value.id,
    'kind': value.kind,
    'name': value.name,
    'description': value.description,
    'tags': value.tags,
    'priceCents': value.priceCents,
    'author': ListWorldTransferRequestsItemFromToJSON(value.author),
    'installs': value.installs,
    'rating': AverageCountToJSON(value.rating),
    'thumbnailUrl': value.thumbnailUrl,
    'version': value.version,
    'updatedAt': value.updatedAt,
    'owned': value.owned,
  };
}

