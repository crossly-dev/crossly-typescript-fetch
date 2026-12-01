import { exists, mapValues } from '../../runtime.ts';
import {
  ListAppsItemCapabilities,
  ListAppsItemCapabilitiesFromJSON,
  ListAppsItemCapabilitiesFromJSONTyped,
  ListAppsItemCapabilitiesToJSON,
} from '../app/ListAppsItemCapabilities.ts';

export interface GetPatScopeResponse {
  scopes: Array<ListAppsItemCapabilities>;
}

export function GetPatScopeResponseFromJSON(json: any): GetPatScopeResponse {
  return GetPatScopeResponseFromJSONTyped(json, false);
}

export function GetPatScopeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPatScopeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scopes': ((json['scopes'] as Array<any>).map(ListAppsItemCapabilitiesFromJSON)),
  };
}

export function GetPatScopeResponseToJSON(value?: GetPatScopeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scopes': ((value.scopes as Array<any>).map(ListAppsItemCapabilitiesToJSON)),
  };
}

