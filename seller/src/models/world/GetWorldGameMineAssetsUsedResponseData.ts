import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldGameMineAssetsUsedResponseDataItems,
  GetWorldGameMineAssetsUsedResponseDataItemsFromJSON,
  GetWorldGameMineAssetsUsedResponseDataItemsFromJSONTyped,
  GetWorldGameMineAssetsUsedResponseDataItemsToJSON,
} from './GetWorldGameMineAssetsUsedResponseDataItems.ts';
import {
  GetWorldGameMineAssetsUsedResponseDataVersions,
  GetWorldGameMineAssetsUsedResponseDataVersionsFromJSON,
  GetWorldGameMineAssetsUsedResponseDataVersionsFromJSONTyped,
  GetWorldGameMineAssetsUsedResponseDataVersionsToJSON,
} from './GetWorldGameMineAssetsUsedResponseDataVersions.ts';

export interface GetWorldGameMineAssetsUsedResponseData {
  engine: GetWorldGameMineAssetsUsedResponseDataEngineEnum;
  /**
   * What was read: each place's published version number, or the Classic package version. Empty = not published yet.
   */
  versions: Array<GetWorldGameMineAssetsUsedResponseDataVersions>;
  items: Array<GetWorldGameMineAssetsUsedResponseDataItems>;
}

export enum GetWorldGameMineAssetsUsedResponseDataEngineEnum {
  World = 'world',
  Classic = 'classic'
}

export function GetWorldGameMineAssetsUsedResponseDataFromJSON(json: any): GetWorldGameMineAssetsUsedResponseData {
  return GetWorldGameMineAssetsUsedResponseDataFromJSONTyped(json, false);
}

export function GetWorldGameMineAssetsUsedResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineAssetsUsedResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'engine': json['engine'],
    'versions': ((json['versions'] as Array<any>).map(GetWorldGameMineAssetsUsedResponseDataVersionsFromJSON)),
    'items': ((json['items'] as Array<any>).map(GetWorldGameMineAssetsUsedResponseDataItemsFromJSON)),
  };
}

export function GetWorldGameMineAssetsUsedResponseDataToJSON(value?: GetWorldGameMineAssetsUsedResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'engine': value.engine,
    'versions': ((value.versions as Array<any>).map(GetWorldGameMineAssetsUsedResponseDataVersionsToJSON)),
    'items': ((value.items as Array<any>).map(GetWorldGameMineAssetsUsedResponseDataItemsToJSON)),
  };
}

