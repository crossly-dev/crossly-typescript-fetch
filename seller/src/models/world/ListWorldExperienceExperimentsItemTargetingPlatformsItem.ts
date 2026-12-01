export enum ListWorldExperienceExperimentsItemTargetingPlatformsItem {
  App = 'app',
  Web = 'web',
  Godot = 'godot'
}

export function ListWorldExperienceExperimentsItemTargetingPlatformsItemFromJSON(json: any): ListWorldExperienceExperimentsItemTargetingPlatformsItem {
  return ListWorldExperienceExperimentsItemTargetingPlatformsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceExperimentsItemTargetingPlatformsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceExperimentsItemTargetingPlatformsItem {
  return json as ListWorldExperienceExperimentsItemTargetingPlatformsItem;
}

export function ListWorldExperienceExperimentsItemTargetingPlatformsItemToJSON(value?: ListWorldExperienceExperimentsItemTargetingPlatformsItem | null): any {
  return value as any;
}

