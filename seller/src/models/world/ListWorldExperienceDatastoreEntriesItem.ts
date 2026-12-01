import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceDatastoreEntriesItem {
  key: string;
  scope: string;
  version: number;
  sizeBytes: number;
  userIds: Array<string>;
  updatedAt: string;
}

export function ListWorldExperienceDatastoreEntriesItemFromJSON(json: any): ListWorldExperienceDatastoreEntriesItem {
  return ListWorldExperienceDatastoreEntriesItemFromJSONTyped(json, false);
}

export function ListWorldExperienceDatastoreEntriesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceDatastoreEntriesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'scope': json['scope'],
    'version': json['version'],
    'sizeBytes': json['sizeBytes'],
    'userIds': json['userIds'],
    'updatedAt': json['updatedAt'],
  };
}

export function ListWorldExperienceDatastoreEntriesItemToJSON(value?: ListWorldExperienceDatastoreEntriesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'scope': value.scope,
    'version': value.version,
    'sizeBytes': value.sizeBytes,
    'userIds': value.userIds,
    'updatedAt': value.updatedAt,
  };
}

