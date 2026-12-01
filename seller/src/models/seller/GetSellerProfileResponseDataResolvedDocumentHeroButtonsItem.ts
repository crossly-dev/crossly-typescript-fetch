export enum GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem {
  Message = 'message',
  Share = 'share',
  Follow = 'follow',
  VisitStore = 'visit_store'
}

export function GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemFromJSON(json: any): GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem {
  return GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem {
  return json as GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem;
}

export function GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemToJSON(value?: GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem | null): any {
  return value as any;
}

