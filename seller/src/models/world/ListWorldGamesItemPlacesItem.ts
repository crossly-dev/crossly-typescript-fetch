export enum ListWorldGamesItemPlacesItem {
  Home = 'home',
  Boutique = 'boutique',
  Space = 'space',
  Own = 'own',
  Commons = 'commons'
}

export function ListWorldGamesItemPlacesItemFromJSON(json: any): ListWorldGamesItemPlacesItem {
  return ListWorldGamesItemPlacesItemFromJSONTyped(json, false);
}

export function ListWorldGamesItemPlacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldGamesItemPlacesItem {
  return json as ListWorldGamesItemPlacesItem;
}

export function ListWorldGamesItemPlacesItemToJSON(value?: ListWorldGamesItemPlacesItem | null): any {
  return value as any;
}

