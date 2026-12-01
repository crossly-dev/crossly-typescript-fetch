import { exists, mapValues } from '../../runtime.ts';
export interface CreateConnectionLightspeedXTokenResponse {
  store?: string | null;
  outlet: string;
  outlets: number;
}

export function CreateConnectionLightspeedXTokenResponseFromJSON(json: any): CreateConnectionLightspeedXTokenResponse {
  return CreateConnectionLightspeedXTokenResponseFromJSONTyped(json, false);
}

export function CreateConnectionLightspeedXTokenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionLightspeedXTokenResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'store': !exists(json, 'store') ? undefined : json['store'],
    'outlet': json['outlet'],
    'outlets': json['outlets'],
  };
}

export function CreateConnectionLightspeedXTokenResponseToJSON(value?: CreateConnectionLightspeedXTokenResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'store': value.store,
    'outlet': value.outlet,
    'outlets': value.outlets,
  };
}

