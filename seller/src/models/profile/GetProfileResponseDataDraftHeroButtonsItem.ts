export enum GetProfileResponseDataDraftHeroButtonsItem {
  Message = 'message',
  Share = 'share',
  Follow = 'follow',
  VisitStore = 'visit_store'
}

export function GetProfileResponseDataDraftHeroButtonsItemFromJSON(json: any): GetProfileResponseDataDraftHeroButtonsItem {
  return GetProfileResponseDataDraftHeroButtonsItemFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftHeroButtonsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftHeroButtonsItem {
  return json as GetProfileResponseDataDraftHeroButtonsItem;
}

export function GetProfileResponseDataDraftHeroButtonsItemToJSON(value?: GetProfileResponseDataDraftHeroButtonsItem | null): any {
  return value as any;
}

