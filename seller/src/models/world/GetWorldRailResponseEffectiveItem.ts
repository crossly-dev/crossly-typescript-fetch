export enum GetWorldRailResponseEffectiveItem {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function GetWorldRailResponseEffectiveItemFromJSON(json: any): GetWorldRailResponseEffectiveItem {
  return GetWorldRailResponseEffectiveItemFromJSONTyped(json, false);
}

export function GetWorldRailResponseEffectiveItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRailResponseEffectiveItem {
  return json as GetWorldRailResponseEffectiveItem;
}

export function GetWorldRailResponseEffectiveItemToJSON(value?: GetWorldRailResponseEffectiveItem | null): any {
  return value as any;
}

