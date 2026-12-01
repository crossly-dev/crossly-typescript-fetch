export enum UpdateSponsoredAdCampaignRequestTargetDevicesItem {
  Mobile = 'mobile',
  Desktop = 'desktop',
  App = 'app'
}

export function UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSON(json: any): UpdateSponsoredAdCampaignRequestTargetDevicesItem {
  return UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSONTyped(json, false);
}

export function UpdateSponsoredAdCampaignRequestTargetDevicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdCampaignRequestTargetDevicesItem {
  return json as UpdateSponsoredAdCampaignRequestTargetDevicesItem;
}

export function UpdateSponsoredAdCampaignRequestTargetDevicesItemToJSON(value?: UpdateSponsoredAdCampaignRequestTargetDevicesItem | null): any {
  return value as any;
}

