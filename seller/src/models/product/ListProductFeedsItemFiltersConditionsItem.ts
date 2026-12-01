export enum ListProductFeedsItemFiltersConditionsItem {
  New = 'new',
  Refurbished = 'refurbished',
  Used = 'used'
}

export function ListProductFeedsItemFiltersConditionsItemFromJSON(json: any): ListProductFeedsItemFiltersConditionsItem {
  return ListProductFeedsItemFiltersConditionsItemFromJSONTyped(json, false);
}

export function ListProductFeedsItemFiltersConditionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemFiltersConditionsItem {
  return json as ListProductFeedsItemFiltersConditionsItem;
}

export function ListProductFeedsItemFiltersConditionsItemToJSON(value?: ListProductFeedsItemFiltersConditionsItem | null): any {
  return value as any;
}

