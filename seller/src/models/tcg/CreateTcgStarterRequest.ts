import { exists, mapValues } from '../../runtime.ts';
export interface CreateTcgStarterRequest {
  faction: string;
}

export function CreateTcgStarterRequestFromJSON(json: any): CreateTcgStarterRequest {
  return CreateTcgStarterRequestFromJSONTyped(json, false);
}

export function CreateTcgStarterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgStarterRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'faction': json['faction'],
  };
}

export function CreateTcgStarterRequestToJSON(value?: CreateTcgStarterRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'faction': value.faction,
  };
}

