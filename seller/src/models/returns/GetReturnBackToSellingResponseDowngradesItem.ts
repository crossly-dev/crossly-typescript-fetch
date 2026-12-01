export enum GetReturnBackToSellingResponseDowngradesItem {
  New = 'new',
  Good = 'good',
  LikeNew = 'like_new',
  Fair = 'fair',
  Poor = 'poor',
  Refurbished = 'refurbished'
}

export function GetReturnBackToSellingResponseDowngradesItemFromJSON(json: any): GetReturnBackToSellingResponseDowngradesItem {
  return GetReturnBackToSellingResponseDowngradesItemFromJSONTyped(json, false);
}

export function GetReturnBackToSellingResponseDowngradesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReturnBackToSellingResponseDowngradesItem {
  return json as GetReturnBackToSellingResponseDowngradesItem;
}

export function GetReturnBackToSellingResponseDowngradesItemToJSON(value?: GetReturnBackToSellingResponseDowngradesItem | null): any {
  return value as any;
}

