import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStoreSettingImportRequestDocument,
  CreateStoreSettingImportRequestDocumentFromJSON,
  CreateStoreSettingImportRequestDocumentFromJSONTyped,
  CreateStoreSettingImportRequestDocumentToJSON,
} from './CreateStoreSettingImportRequestDocument.ts';

export interface CreateStoreSettingImportRequest {
  /**
   * The store to import into.
   */
  storefrontId: string;
  document: CreateStoreSettingImportRequestDocument;
  /**
   * Groups to import (shared store-settings STORE_SETTING_FAMILIES), or 'all' = every group the file holds. Accepts "all", or an array of string.
   */
  families?: any | null;
  mode?: CreateStoreSettingImportRequestModeEnum;
}

export enum CreateStoreSettingImportRequestModeEnum {
  Merge = 'merge',
  Replace = 'replace'
}

export function CreateStoreSettingImportRequestFromJSON(json: any): CreateStoreSettingImportRequest {
  return CreateStoreSettingImportRequestFromJSONTyped(json, false);
}

export function CreateStoreSettingImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingImportRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'document': CreateStoreSettingImportRequestDocumentFromJSON(json['document']),
    'families': !exists(json, 'families') ? undefined : json['families'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
  };
}

export function CreateStoreSettingImportRequestToJSON(value?: CreateStoreSettingImportRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'document': CreateStoreSettingImportRequestDocumentToJSON(value.document),
    'families': value.families,
    'mode': value.mode,
  };
}

