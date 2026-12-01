export enum ListShowroomItemSearchItemBadgesItem {
  Listed = 'listed',
  Passport = 'passport',
  MultiUnit = 'multi_unit'
}

export function ListShowroomItemSearchItemBadgesItemFromJSON(json: any): ListShowroomItemSearchItemBadgesItem {
  return ListShowroomItemSearchItemBadgesItemFromJSONTyped(json, false);
}

export function ListShowroomItemSearchItemBadgesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListShowroomItemSearchItemBadgesItem {
  return json as ListShowroomItemSearchItemBadgesItem;
}

export function ListShowroomItemSearchItemBadgesItemToJSON(value?: ListShowroomItemSearchItemBadgesItem | null): any {
  return value as any;
}

