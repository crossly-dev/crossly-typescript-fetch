import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceDatastoreEntryResponseData {
  store: string;
  scope: string;
  key: string;
  version: number;
  sizeBytes: number;
  userIds: Array<string>;
  attributes: { [key: string]: any; };
  createdAt: string;
  updatedAt: string;
}

export function GetWorldExperienceDatastoreEntryResponseDataFromJSON(json: any): GetWorldExperienceDatastoreEntryResponseData {
  return GetWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceDatastoreEntryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceDatastoreEntryResponseData {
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
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetWorldExperienceDatastoreEntryResponseDataToJSON(value?: GetWorldExperienceDatastoreEntryResponseData | null): any {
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
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
  };
}

