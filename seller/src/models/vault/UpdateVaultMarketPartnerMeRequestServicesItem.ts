export enum UpdateVaultMarketPartnerMeRequestServicesItem {
  Consignment = 'consignment',
  Photography = 'photography',
  Authentication = 'authentication',
  WalkIn = 'walk_in',
  GradingPrep = 'grading_prep'
}

export function UpdateVaultMarketPartnerMeRequestServicesItemFromJSON(json: any): UpdateVaultMarketPartnerMeRequestServicesItem {
  return UpdateVaultMarketPartnerMeRequestServicesItemFromJSONTyped(json, false);
}

export function UpdateVaultMarketPartnerMeRequestServicesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPartnerMeRequestServicesItem {
  return json as UpdateVaultMarketPartnerMeRequestServicesItem;
}

export function UpdateVaultMarketPartnerMeRequestServicesItemToJSON(value?: UpdateVaultMarketPartnerMeRequestServicesItem | null): any {
  return value as any;
}

