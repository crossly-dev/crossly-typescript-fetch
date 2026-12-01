import { exists, mapValues } from '../../runtime.ts';
export interface GetConnectionSettingResponseData {
  accountId: string;
  platform: string;
  panelId: GetConnectionSettingResponseDataPanelIdEnum;
  values: { [key: string]: any; };
}

export enum GetConnectionSettingResponseDataPanelIdEnum {
  OfferDefaults = 'offer_defaults',
  MercariSmartPricing = 'mercari_smart_pricing',
  EbayOffersAndPolicies = 'ebay_offers_and_policies',
  PoshmarkListingDefaults = 'poshmark_listing_defaults',
  BumpDefaults = 'bump_defaults',
  WhatnotDefaults = 'whatnot_defaults'
}

export function GetConnectionSettingResponseDataFromJSON(json: any): GetConnectionSettingResponseData {
  return GetConnectionSettingResponseDataFromJSONTyped(json, false);
}

export function GetConnectionSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'platform': json['platform'],
    'panelId': json['panelId'],
    'values': json['values'],
  };
}

export function GetConnectionSettingResponseDataToJSON(value?: GetConnectionSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
    'platform': value.platform,
    'panelId': value.panelId,
    'values': value.values,
  };
}

