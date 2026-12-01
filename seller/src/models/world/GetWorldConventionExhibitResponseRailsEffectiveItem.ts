export enum GetWorldConventionExhibitResponseRailsEffectiveItem {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function GetWorldConventionExhibitResponseRailsEffectiveItemFromJSON(json: any): GetWorldConventionExhibitResponseRailsEffectiveItem {
  return GetWorldConventionExhibitResponseRailsEffectiveItemFromJSONTyped(json, false);
}

export function GetWorldConventionExhibitResponseRailsEffectiveItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionExhibitResponseRailsEffectiveItem {
  return json as GetWorldConventionExhibitResponseRailsEffectiveItem;
}

export function GetWorldConventionExhibitResponseRailsEffectiveItemToJSON(value?: GetWorldConventionExhibitResponseRailsEffectiveItem | null): any {
  return value as any;
}

