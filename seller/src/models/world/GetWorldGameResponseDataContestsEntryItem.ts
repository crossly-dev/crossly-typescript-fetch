export enum GetWorldGameResponseDataContestsEntryItem {
  Free = 'free',
  Paid = 'paid',
  Sponsored = 'sponsored'
}

export function GetWorldGameResponseDataContestsEntryItemFromJSON(json: any): GetWorldGameResponseDataContestsEntryItem {
  return GetWorldGameResponseDataContestsEntryItemFromJSONTyped(json, false);
}

export function GetWorldGameResponseDataContestsEntryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponseDataContestsEntryItem {
  return json as GetWorldGameResponseDataContestsEntryItem;
}

export function GetWorldGameResponseDataContestsEntryItemToJSON(value?: GetWorldGameResponseDataContestsEntryItem | null): any {
  return value as any;
}

