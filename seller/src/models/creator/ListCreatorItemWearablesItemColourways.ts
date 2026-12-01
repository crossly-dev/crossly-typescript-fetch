import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorItemWearablesItemColourways {
  name: string;
  colors: { [key: string]: any; };
}

export function ListCreatorItemWearablesItemColourwaysFromJSON(json: any): ListCreatorItemWearablesItemColourways {
  return ListCreatorItemWearablesItemColourwaysFromJSONTyped(json, false);
}

export function ListCreatorItemWearablesItemColourwaysFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesItemColourways {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'colors': json['colors'],
  };
}

export function ListCreatorItemWearablesItemColourwaysToJSON(value?: ListCreatorItemWearablesItemColourways | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'colors': value.colors,
  };
}

