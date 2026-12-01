import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontSettingResponseDataStorePoliciesShipping {
  /**
   * The preset the store picked, or null (= the seller's default).
   */
  presetId?: string | null;
  /**
   * What the store resolves to: preset id / name / level.
   */
  resolvedPresetId?: string | null;
  resolvedPresetName?: string | null;
  level: UpdateStorefrontSettingResponseDataStorePoliciesShippingLevelEnum;
  body?: { [key: string]: any; } | null;
}

export enum UpdateStorefrontSettingResponseDataStorePoliciesShippingLevelEnum {
  Default = 'default',
  Override = 'override',
  Legacy = 'legacy',
  Listing = 'listing',
  Store = 'store',
  SellerDefault = 'seller_default'
}

export function UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSON(json: any): UpdateStorefrontSettingResponseDataStorePoliciesShipping {
  return UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSONTyped(json, false);
}

export function UpdateStorefrontSettingResponseDataStorePoliciesShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSettingResponseDataStorePoliciesShipping {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'resolvedPresetId': !exists(json, 'resolvedPresetId') ? undefined : json['resolvedPresetId'],
    'resolvedPresetName': !exists(json, 'resolvedPresetName') ? undefined : json['resolvedPresetName'],
    'level': json['level'],
    'body': !exists(json, 'body') ? undefined : json['body'],
  };
}

export function UpdateStorefrontSettingResponseDataStorePoliciesShippingToJSON(value?: UpdateStorefrontSettingResponseDataStorePoliciesShipping | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'presetId': value.presetId,
    'resolvedPresetId': value.resolvedPresetId,
    'resolvedPresetName': value.resolvedPresetName,
    'level': value.level,
    'body': value.body,
  };
}

