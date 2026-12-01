export enum UpdateShowroom2ResponseDataSettingsSortByItem {
  brand = 'brand',
  label = 'label',
  status = 'status',
  age = 'age',
  condition = 'condition',
  size = 'size',
  title = 'title',
  valueOption = 'value',
  set = 'set',
  year = 'year',
  team = 'team',
  grade = 'grade',
  game = 'game',
  franchise = 'franchise',
  era = 'era',
  genre = 'genre',
  colour = 'colour'
}

export function UpdateShowroom2ResponseDataSettingsSortByItemFromJSON(json: any): UpdateShowroom2ResponseDataSettingsSortByItem {
  return UpdateShowroom2ResponseDataSettingsSortByItemFromJSONTyped(json, false);
}

export function UpdateShowroom2ResponseDataSettingsSortByItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroom2ResponseDataSettingsSortByItem {
  return json as UpdateShowroom2ResponseDataSettingsSortByItem;
}

export function UpdateShowroom2ResponseDataSettingsSortByItemToJSON(value?: UpdateShowroom2ResponseDataSettingsSortByItem | null): any {
  return value as any;
}

