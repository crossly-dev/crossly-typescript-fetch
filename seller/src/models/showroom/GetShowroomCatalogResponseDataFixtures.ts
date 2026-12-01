import { exists, mapValues } from '../../runtime.ts';
export interface GetShowroomCatalogResponseDataFixtures {
  display: string;
  label: string;
  tagline: string;
  type: GetShowroomCatalogResponseDataFixturesTypeEnum;
  slotsPerUnit: number;
  unitLabel: string;
  containerKey?: string | null;
  maxUnits: number;
}

export enum GetShowroomCatalogResponseDataFixturesTypeEnum {
  Table = 'table',
  Bin = 'bin',
  Case = 'case',
  Shelf = 'shelf',
  Wall = 'wall',
  Rack = 'rack'
}

export function GetShowroomCatalogResponseDataFixturesFromJSON(json: any): GetShowroomCatalogResponseDataFixtures {
  return GetShowroomCatalogResponseDataFixturesFromJSONTyped(json, false);
}

export function GetShowroomCatalogResponseDataFixturesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponseDataFixtures {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'display': json['display'],
    'label': json['label'],
    'tagline': json['tagline'],
    'type': json['type'],
    'slotsPerUnit': json['slotsPerUnit'],
    'unitLabel': json['unitLabel'],
    'containerKey': !exists(json, 'containerKey') ? undefined : json['containerKey'],
    'maxUnits': json['maxUnits'],
  };
}

export function GetShowroomCatalogResponseDataFixturesToJSON(value?: GetShowroomCatalogResponseDataFixtures | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'display': value.display,
    'label': value.label,
    'tagline': value.tagline,
    'type': value.type,
    'slotsPerUnit': value.slotsPerUnit,
    'unitLabel': value.unitLabel,
    'containerKey': value.containerKey,
    'maxUnits': value.maxUnits,
  };
}

