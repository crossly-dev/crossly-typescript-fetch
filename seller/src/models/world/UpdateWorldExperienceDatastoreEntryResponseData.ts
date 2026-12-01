import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceDatastoreEntryResponseData {
  store: string;
  scope: string;
  key: string;
  version: number;
  sizeBytes: number;
  userIds: Array<string>;
  attributes: { [key: string]: any; };
  updatedAt: string;
}

export function UpdateWorldExperienceDatastoreEntryResponseDataFromJSON(json: any): UpdateWorldExperienceDatastoreEntryResponseData {
  return UpdateWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceDatastoreEntryResponseData {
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
  };
}

export function UpdateWorldExperienceDatastoreEntryResponseDataToJSON(value?: UpdateWorldExperienceDatastoreEntryResponseData | null): any {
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
  };
}

