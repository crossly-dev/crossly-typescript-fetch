import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialLeasesItem {
  address: string;
  label: string;
  maintenanceWeeklyCents: number;
  id: string;
  plotIndex: number;
  rentWeeklyCents: number;
  streetSlug: string;
  streetName: string;
}

export function ListSpatialLeasesItemFromJSON(json: any): ListSpatialLeasesItem {
  return ListSpatialLeasesItemFromJSONTyped(json, false);
}

export function ListSpatialLeasesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialLeasesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'address': json['address'],
    'label': json['label'],
    'maintenanceWeeklyCents': json['maintenanceWeeklyCents'],
    'id': json['id'],
    'plotIndex': json['plotIndex'],
    'rentWeeklyCents': json['rentWeeklyCents'],
    'streetSlug': json['streetSlug'],
    'streetName': json['streetName'],
  };
}

export function ListSpatialLeasesItemToJSON(value?: ListSpatialLeasesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'address': value.address,
    'label': value.label,
    'maintenanceWeeklyCents': value.maintenanceWeeklyCents,
    'id': value.id,
    'plotIndex': value.plotIndex,
    'rentWeeklyCents': value.rentWeeklyCents,
    'streetSlug': value.streetSlug,
    'streetName': value.streetName,
  };
}

