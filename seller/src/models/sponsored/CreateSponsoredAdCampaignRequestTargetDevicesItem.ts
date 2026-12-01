export enum CreateSponsoredAdCampaignRequestTargetDevicesItem {
  Mobile = 'mobile',
  Desktop = 'desktop',
  App = 'app'
}

export function CreateSponsoredAdCampaignRequestTargetDevicesItemFromJSON(json: any): CreateSponsoredAdCampaignRequestTargetDevicesItem {
  return CreateSponsoredAdCampaignRequestTargetDevicesItemFromJSONTyped(json, false);
}

export function CreateSponsoredAdCampaignRequestTargetDevicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdCampaignRequestTargetDevicesItem {
  return json as CreateSponsoredAdCampaignRequestTargetDevicesItem;
}

export function CreateSponsoredAdCampaignRequestTargetDevicesItemToJSON(value?: CreateSponsoredAdCampaignRequestTargetDevicesItem | null): any {
  return value as any;
}

