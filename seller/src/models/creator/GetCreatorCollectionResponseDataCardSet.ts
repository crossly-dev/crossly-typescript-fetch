import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionResponseDataCardSetProgress,
  GetCreatorCollectionResponseDataCardSetProgressFromJSON,
  GetCreatorCollectionResponseDataCardSetProgressFromJSONTyped,
  GetCreatorCollectionResponseDataCardSetProgressToJSON,
} from './GetCreatorCollectionResponseDataCardSetProgress.ts';

export interface GetCreatorCollectionResponseDataCardSet {
  id: string;
  name: string;
  setCode: string;
  gameId: string;
  progress?: GetCreatorCollectionResponseDataCardSetProgress | null;
}

export function GetCreatorCollectionResponseDataCardSetFromJSON(json: any): GetCreatorCollectionResponseDataCardSet {
  return GetCreatorCollectionResponseDataCardSetFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataCardSetFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataCardSet {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'setCode': json['setCode'],
    'gameId': json['gameId'],
    'progress': !exists(json, 'progress') ? undefined : GetCreatorCollectionResponseDataCardSetProgressFromJSON(json['progress']),
  };
}

export function GetCreatorCollectionResponseDataCardSetToJSON(value?: GetCreatorCollectionResponseDataCardSet | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'setCode': value.setCode,
    'gameId': value.gameId,
    'progress': GetCreatorCollectionResponseDataCardSetProgressToJSON(value.progress),
  };
}

