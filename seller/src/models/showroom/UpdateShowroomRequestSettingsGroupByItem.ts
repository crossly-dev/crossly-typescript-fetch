export enum UpdateShowroomRequestSettingsGroupByItem {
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

export function UpdateShowroomRequestSettingsGroupByItemFromJSON(json: any): UpdateShowroomRequestSettingsGroupByItem {
  return UpdateShowroomRequestSettingsGroupByItemFromJSONTyped(json, false);
}

export function UpdateShowroomRequestSettingsGroupByItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateShowroomRequestSettingsGroupByItem {
  return json as UpdateShowroomRequestSettingsGroupByItem;
}

export function UpdateShowroomRequestSettingsGroupByItemToJSON(value?: UpdateShowroomRequestSettingsGroupByItem | null): any {
  return value as any;
}

