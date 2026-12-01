export enum GetWorldCapabilityCatalogueResponseDataKindsClientsItem {
  App = 'app',
  Api = 'api',
  Web = 'web',
  Godot = 'godot',
  Runner = 'runner'
}

export function GetWorldCapabilityCatalogueResponseDataKindsClientsItemFromJSON(json: any): GetWorldCapabilityCatalogueResponseDataKindsClientsItem {
  return GetWorldCapabilityCatalogueResponseDataKindsClientsItemFromJSONTyped(json, false);
}

export function GetWorldCapabilityCatalogueResponseDataKindsClientsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityCatalogueResponseDataKindsClientsItem {
  return json as GetWorldCapabilityCatalogueResponseDataKindsClientsItem;
}

export function GetWorldCapabilityCatalogueResponseDataKindsClientsItemToJSON(value?: GetWorldCapabilityCatalogueResponseDataKindsClientsItem | null): any {
  return value as any;
}

