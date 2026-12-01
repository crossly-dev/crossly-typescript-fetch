import { exists, mapValues } from '../../runtime.ts';
import {
  ListTcgCreatorMineItemVersions,
  ListTcgCreatorMineItemVersionsFromJSON,
  ListTcgCreatorMineItemVersionsFromJSONTyped,
  ListTcgCreatorMineItemVersionsToJSON,
} from './ListTcgCreatorMineItemVersions.ts';

export interface ListTcgCreatorMineItem {
  id: string;
  name: string;
  setCode: string;
  status: string;
  liveVersion?: number | null;
  releasedAt?: Date | null;
  versions: Array<ListTcgCreatorMineItemVersions>;
}

export function ListTcgCreatorMineItemFromJSON(json: any): ListTcgCreatorMineItem {
  return ListTcgCreatorMineItemFromJSONTyped(json, false);
}

export function ListTcgCreatorMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'setCode': json['setCode'],
    'status': json['status'],
    'liveVersion': !exists(json, 'liveVersion') ? undefined : json['liveVersion'],
    'releasedAt': !exists(json, 'releasedAt') ? undefined : (json['releasedAt'] === null ? null : new Date(json['releasedAt'])),
    'versions': ((json['versions'] as Array<any>).map(ListTcgCreatorMineItemVersionsFromJSON)),
  };
}

export function ListTcgCreatorMineItemToJSON(value?: ListTcgCreatorMineItem | null): any {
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
    'status': value.status,
    'liveVersion': value.liveVersion,
    'releasedAt': value.releasedAt === undefined ? undefined : (value.releasedAt === null ? null : value.releasedAt.toISOString()),
    'versions': ((value.versions as Array<any>).map(ListTcgCreatorMineItemVersionsToJSON)),
  };
}

