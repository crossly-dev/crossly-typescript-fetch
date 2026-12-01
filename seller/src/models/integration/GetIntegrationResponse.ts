import { exists, mapValues } from '../../runtime.ts';
import {
  GetIntegrationResponseGroups,
  GetIntegrationResponseGroupsFromJSON,
  GetIntegrationResponseGroupsFromJSONTyped,
  GetIntegrationResponseGroupsToJSON,
} from './GetIntegrationResponseGroups.ts';

export interface GetIntegrationResponse {
  storefrontId?: string | null;
  groups: Array<GetIntegrationResponseGroups>;
}

export function GetIntegrationResponseFromJSON(json: any): GetIntegrationResponse {
  return GetIntegrationResponseFromJSONTyped(json, false);
}

export function GetIntegrationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'groups': ((json['groups'] as Array<any>).map(GetIntegrationResponseGroupsFromJSON)),
  };
}

export function GetIntegrationResponseToJSON(value?: GetIntegrationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'groups': ((value.groups as Array<any>).map(GetIntegrationResponseGroupsToJSON)),
  };
}

