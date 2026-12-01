import { exists, mapValues } from '../../runtime.ts';
import {
  AverageCount,
  AverageCountFromJSON,
  AverageCountFromJSONTyped,
  AverageCountToJSON,
} from '../common/AverageCount.ts';
import {
  ListWorldTransferRequestsItemFrom,
  ListWorldTransferRequestsItemFromFromJSON,
  ListWorldTransferRequestsItemFromFromJSONTyped,
  ListWorldTransferRequestsItemFromToJSON,
} from '../world/ListWorldTransferRequestsItemFrom.ts';

export interface ListToolboxAssetsItem {
  id: string;
  kind: ListToolboxAssetsItemKindEnum;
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

export enum ListToolboxAssetsItemKindEnum {
  Package = 'package',
  Image = 'image',
  Model = 'model',
  Script = 'script',
  Sound = 'sound',
  Animation = 'animation'
}

export function ListToolboxAssetsItemFromJSON(json: any): ListToolboxAssetsItem {
  return ListToolboxAssetsItemFromJSONTyped(json, false);
}

export function ListToolboxAssetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxAssetsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function ListToolboxAssetsItemToJSON(value?: ListToolboxAssetsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

