import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketplaceAdCampaignResponseDataVerbs {
  listAdCampaigns: GetMarketplaceAdCampaignResponseDataVerbsListAdCampaignsEnum;
  createAdCampaign: GetMarketplaceAdCampaignResponseDataVerbsCreateAdCampaignEnum;
  addToCampaign: GetMarketplaceAdCampaignResponseDataVerbsAddToCampaignEnum;
  removeFromCampaign: GetMarketplaceAdCampaignResponseDataVerbsRemoveFromCampaignEnum;
  setAdRate: GetMarketplaceAdCampaignResponseDataVerbsSetAdRateEnum;
  getAdStatus: GetMarketplaceAdCampaignResponseDataVerbsGetAdStatusEnum;
}

export enum GetMarketplaceAdCampaignResponseDataVerbsListAdCampaignsEnum {
  Unsupported = 'unsupported',
  Wired = 'wired',
  NeedsHar = 'needs_har'
}/**
*/
export enum GetMarketplaceAdCampaignResponseDataVerbsCreateAdCampaignEnum {
  Unsupported = 'unsupported',
  Wired = 'wired',
  NeedsHar = 'needs_har'
}/**
*/
export enum GetMarketplaceAdCampaignResponseDataVerbsAddToCampaignEnum {
  Unsupported = 'unsupported',
  Wired = 'wired',
  NeedsHar = 'needs_har'
}/**
*/
export enum GetMarketplaceAdCampaignResponseDataVerbsRemoveFromCampaignEnum {
  Unsupported = 'unsupported',
  Wired = 'wired',
  NeedsHar = 'needs_har'
}/**
*/
export enum GetMarketplaceAdCampaignResponseDataVerbsSetAdRateEnum {
  Unsupported = 'unsupported',
  Wired = 'wired',
  NeedsHar = 'needs_har'
}/**
*/
export enum GetMarketplaceAdCampaignResponseDataVerbsGetAdStatusEnum {
  Unsupported = 'unsupported',
  Wired = 'wired',
  NeedsHar = 'needs_har'
}

export function GetMarketplaceAdCampaignResponseDataVerbsFromJSON(json: any): GetMarketplaceAdCampaignResponseDataVerbs {
  return GetMarketplaceAdCampaignResponseDataVerbsFromJSONTyped(json, false);
}

export function GetMarketplaceAdCampaignResponseDataVerbsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketplaceAdCampaignResponseDataVerbs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listAdCampaigns': json['listAdCampaigns'],
    'createAdCampaign': json['createAdCampaign'],
    'addToCampaign': json['addToCampaign'],
    'removeFromCampaign': json['removeFromCampaign'],
    'setAdRate': json['setAdRate'],
    'getAdStatus': json['getAdStatus'],
  };
}

export function GetMarketplaceAdCampaignResponseDataVerbsToJSON(value?: GetMarketplaceAdCampaignResponseDataVerbs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listAdCampaigns': value.listAdCampaigns,
    'createAdCampaign': value.createAdCampaign,
    'addToCampaign': value.addToCampaign,
    'removeFromCampaign': value.removeFromCampaign,
    'setAdRate': value.setAdRate,
    'getAdStatus': value.getAdStatus,
  };
}

