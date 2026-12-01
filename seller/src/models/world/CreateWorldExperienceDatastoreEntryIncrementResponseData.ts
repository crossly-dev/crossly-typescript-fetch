import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceDatastoreEntryIncrementResponseData {
  store: string;
  scope: string;
  key: string;
  version: number;
  sizeBytes: number;
  userIds: Array<string>;
  attributes: { [key: string]: any; };
  updatedAt: string;
  value: number;
}

export function CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSON(json: any): CreateWorldExperienceDatastoreEntryIncrementResponseData {
  return CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceDatastoreEntryIncrementResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceDatastoreEntryIncrementResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'store': json['store'],
    'scope': json['scope'],
    'key': json['key'],
    'version': json['version'],
    'sizeBytes': json['sizeBytes'],
    'userIds': json['userIds'],
    'attributes': json['attributes'],
    'updatedAt': json['updatedAt'],
    'value': json['value'],
  };
}

export function CreateWorldExperienceDatastoreEntryIncrementResponseDataToJSON(value?: CreateWorldExperienceDatastoreEntryIncrementResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'store': value.store,
    'scope': value.scope,
    'key': value.key,
    'version': value.version,
    'sizeBytes': value.sizeBytes,
    'userIds': value.userIds,
    'attributes': value.attributes,
    'updatedAt': value.updatedAt,
    'value': value.value,
  };
}

