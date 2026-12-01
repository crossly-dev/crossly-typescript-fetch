import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoreSettingImportRequestDocumentStore,
  CreateStoreSettingImportRequestDocumentStoreFromJSON,
  CreateStoreSettingImportRequestDocumentStoreFromJSONTyped,
  CreateStoreSettingImportRequestDocumentStoreToJSON,
} from './CreateStoreSettingImportRequestDocumentStore.ts';

/**
 * A file from GET /v1/store-settings/export: { format: "crossly.store-settings", version, families }.
 */
export interface CreateStoreSettingImportRequestDocument {
  format: CreateStoreSettingImportRequestDocumentFormatEnum;
  version: number;
  exportedAt?: string;
  store?: CreateStoreSettingImportRequestDocumentStore;
  families: { [key: string]: object; };
}

export enum CreateStoreSettingImportRequestDocumentFormatEnum {
  CrosslyStoreSettings = 'crossly.store-settings'
}

export function CreateStoreSettingImportRequestDocumentFromJSON(json: any): CreateStoreSettingImportRequestDocument {
  return CreateStoreSettingImportRequestDocumentFromJSONTyped(json, false);
}

export function CreateStoreSettingImportRequestDocumentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingImportRequestDocument {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'format': json['format'],
    'version': json['version'],
    'exportedAt': !exists(json, 'exportedAt') ? undefined : json['exportedAt'],
    'store': !exists(json, 'store') ? undefined : CreateStoreSettingImportRequestDocumentStoreFromJSON(json['store']),
    'families': json['families'],
  };
}

export function CreateStoreSettingImportRequestDocumentToJSON(value?: CreateStoreSettingImportRequestDocument | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'format': value.format,
    'version': value.version,
    'exportedAt': value.exportedAt,
    'store': CreateStoreSettingImportRequestDocumentStoreToJSON(value.store),
    'families': value.families,
  };
}

