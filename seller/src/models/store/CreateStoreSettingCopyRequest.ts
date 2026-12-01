import { exists, mapValues } from '../../runtime.ts';
export interface CreateStoreSettingCopyRequest {
  fromStorefrontId: string;
  toStorefrontIds: Array<string>;
  /**
   * Groups to copy (shared store-settings STORE_SETTING_FAMILIES), or 'all'. Accepts "all", or an array of string.
   */
  families?: any | null;
  mode?: CreateStoreSettingCopyRequestModeEnum;
}

export enum CreateStoreSettingCopyRequestModeEnum {
  Merge = 'merge',
  Replace = 'replace'
}

export function CreateStoreSettingCopyRequestFromJSON(json: any): CreateStoreSettingCopyRequest {
  return CreateStoreSettingCopyRequestFromJSONTyped(json, false);
}

export function CreateStoreSettingCopyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreSettingCopyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'fromStorefrontId': json['fromStorefrontId'],
    'toStorefrontIds': json['toStorefrontIds'],
    'families': !exists(json, 'families') ? undefined : json['families'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
  };
}

export function CreateStoreSettingCopyRequestToJSON(value?: CreateStoreSettingCopyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'fromStorefrontId': value.fromStorefrontId,
    'toStorefrontIds': value.toStorefrontIds,
    'families': value.families,
    'mode': value.mode,
  };
}

