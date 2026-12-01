export enum GetWorldGameResponseDataPlacesItem {
  Home = 'home',
  Boutique = 'boutique',
  Space = 'space',
  Own = 'own',
  Commons = 'commons'
}

export function GetWorldGameResponseDataPlacesItemFromJSON(json: any): GetWorldGameResponseDataPlacesItem {
  return GetWorldGameResponseDataPlacesItemFromJSONTyped(json, false);
}

export function GetWorldGameResponseDataPlacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameResponseDataPlacesItem {
  return json as GetWorldGameResponseDataPlacesItem;
}

export function GetWorldGameResponseDataPlacesItemToJSON(value?: GetWorldGameResponseDataPlacesItem | null): any {
  return value as any;
}

