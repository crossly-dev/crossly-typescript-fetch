export enum UpdateShowroom2ResponseDataItemsBadgesItem {
  Listed = 'listed',
  Passport = 'passport',
  MultiUnit = 'multi_unit'
}

export function UpdateShowroom2ResponseDataItemsBadgesItemFromJSON(json: any): UpdateShowroom2ResponseDataItemsBadgesItem {
  return UpdateShowroom2ResponseDataItemsBadgesItemFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataItemsBadgesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataItemsBadgesItem {
  return json as UpdateShowroom2ResponseDataItemsBadgesItem;
}

export function UpdateShowroom2ResponseDataItemsBadgesItemToJSON(value?: UpdateShowroom2ResponseDataItemsBadgesItem | null): any {
  return value as any;
}

