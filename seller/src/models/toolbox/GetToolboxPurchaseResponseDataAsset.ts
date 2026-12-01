import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldTransferRequestsItemFrom,
  ListWorldTransferRequestsItemFromFromJSON,
  ListWorldTransferRequestsItemFromFromJSONTyped,
  ListWorldTransferRequestsItemFromToJSON,
} from '../world/ListWorldTransferRequestsItemFrom.ts';

export interface GetToolboxPurchaseResponseDataAsset {
  id: string;
  name: string;
  kind: string;
  author: ListWorldTransferRequestsItemFrom;
}

export function GetToolboxPurchaseResponseDataAssetFromJSON(json: any): GetToolboxPurchaseResponseDataAsset {
  return GetToolboxPurchaseResponseDataAssetFromJSONTyped(json, false);
}

export function GetToolboxPurchaseResponseDataAssetFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxPurchaseResponseDataAsset {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'kind': json['kind'],
    'author': ListWorldTransferRequestsItemFromFromJSON(json['author']),
  };
}

export function GetToolboxPurchaseResponseDataAssetToJSON(value?: GetToolboxPurchaseResponseDataAsset | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'kind': value.kind,
    'author': ListWorldTransferRequestsItemFromToJSON(value.author),
  };
}

