import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingEventCancelResponseData,
  CreateBrandingEventCancelResponseDataFromJSON,
  CreateBrandingEventCancelResponseDataFromJSONTyped,
  CreateBrandingEventCancelResponseDataToJSON,
} from './CreateBrandingEventCancelResponseData.ts';
import {
  GetBrandingEventResponseDataOneOfGroups,
  GetBrandingEventResponseDataOneOfGroupsFromJSON,
  GetBrandingEventResponseDataOneOfGroupsFromJSONTyped,
  GetBrandingEventResponseDataOneOfGroupsToJSON,
} from './GetBrandingEventResponseDataOneOfGroups.ts';

export interface GetBrandingEventResponseData {
  groups?: Array<GetBrandingEventResponseDataOneOfGroups>;
  items?: Array<CreateBrandingEventCancelResponseData>;
}

export function GetBrandingEventResponseDataFromJSON(json: any): GetBrandingEventResponseData {
  return GetBrandingEventResponseDataFromJSONTyped(json, false);
}

export function GetBrandingEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingEventResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groups': !exists(json, 'groups') ? undefined : ((json['groups'] as Array<any>).map(GetBrandingEventResponseDataOneOfGroupsFromJSON)),
    'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(CreateBrandingEventCancelResponseDataFromJSON)),
  };
}

export function GetBrandingEventResponseDataToJSON(value?: GetBrandingEventResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groups': value.groups === undefined ? undefined : ((value.groups as Array<any>).map(GetBrandingEventResponseDataOneOfGroupsToJSON)),
    'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(CreateBrandingEventCancelResponseDataToJSON)),
  };
}

