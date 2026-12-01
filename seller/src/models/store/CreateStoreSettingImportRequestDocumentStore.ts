import { exists, mapValues } from '../../runtime.ts';
export interface CreateStoreSettingImportRequestDocumentStore {
  name?: string;
}

export function CreateStoreSettingImportRequestDocumentStoreFromJSON(json: any): CreateStoreSettingImportRequestDocumentStore {
  return CreateStoreSettingImportRequestDocumentStoreFromJSONTyped(json, false);
}

export function CreateStoreSettingImportRequestDocumentStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingImportRequestDocumentStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function CreateStoreSettingImportRequestDocumentStoreToJSON(value?: CreateStoreSettingImportRequestDocumentStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

