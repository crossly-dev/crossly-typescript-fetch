import { exists, mapValues } from '../../runtime.ts';
import {
  AverageCount,
  AverageCountFromJSON,
  AverageCountFromJSONTyped,
  AverageCountToJSON,
} from '../common/AverageCount.ts';
import {
  CreateToolboxAssetUseResponseDataCredits,
  CreateToolboxAssetUseResponseDataCreditsFromJSON,
  CreateToolboxAssetUseResponseDataCreditsFromJSONTyped,
  CreateToolboxAssetUseResponseDataCreditsToJSON,
} from './CreateToolboxAssetUseResponseDataCredits.ts';
import {
  GetToolboxAssetResponseDataPurchase,
  GetToolboxAssetResponseDataPurchaseFromJSON,
  GetToolboxAssetResponseDataPurchaseFromJSONTyped,
  GetToolboxAssetResponseDataPurchaseToJSON,
} from './GetToolboxAssetResponseDataPurchase.ts';
import {
  GetToolboxAssetResponseDataVersions,
  GetToolboxAssetResponseDataVersionsFromJSON,
  GetToolboxAssetResponseDataVersionsFromJSONTyped,
  GetToolboxAssetResponseDataVersionsToJSON,
} from './GetToolboxAssetResponseDataVersions.ts';
import {
  ListWorldTransferRequestsItemFrom,
  ListWorldTransferRequestsItemFromFromJSON,
  ListWorldTransferRequestsItemFromFromJSONTyped,
  ListWorldTransferRequestsItemFromToJSON,
} from '../world/ListWorldTransferRequestsItemFrom.ts';

export interface GetToolboxAssetResponseData {
  status: string;
  versions: Array<GetToolboxAssetResponseDataVersions>;
  credits: Array<CreateToolboxAssetUseResponseDataCredits>;
  licence: string;
  nodeCount: number;
  hasScripts: boolean;
  /**
   * Class → count over the live payload, for the preview.
   */
  classes: { [key: string]: any; };
  purchase?: GetToolboxAssetResponseDataPurchase | null;
  id: string;
  kind: GetToolboxAssetResponseDataKindEnum;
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

export enum GetToolboxAssetResponseDataKindEnum {
  Package = 'package',
  Image = 'image',
  Model = 'model',
  Script = 'script',
  Sound = 'sound',
  Animation = 'animation'
}

export function GetToolboxAssetResponseDataFromJSON(json: any): GetToolboxAssetResponseData {
  return GetToolboxAssetResponseDataFromJSONTyped(json, false);
}

export function GetToolboxAssetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'versions': ((json['versions'] as Array<any>).map(GetToolboxAssetResponseDataVersionsFromJSON)),
    'credits': ((json['credits'] as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsFromJSON)),
    'licence': json['licence'],
    'nodeCount': json['nodeCount'],
    'hasScripts': json['hasScripts'],
    'classes': json['classes'],
    'purchase': !exists(json, 'purchase') ? undefined : GetToolboxAssetResponseDataPurchaseFromJSON(json['purchase']),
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

export function GetToolboxAssetResponseDataToJSON(value?: GetToolboxAssetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'versions': ((value.versions as Array<any>).map(GetToolboxAssetResponseDataVersionsToJSON)),
    'credits': ((value.credits as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsToJSON)),
    'licence': value.licence,
    'nodeCount': value.nodeCount,
    'hasScripts': value.hasScripts,
    'classes': value.classes,
    'purchase': GetToolboxAssetResponseDataPurchaseToJSON(value.purchase),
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

