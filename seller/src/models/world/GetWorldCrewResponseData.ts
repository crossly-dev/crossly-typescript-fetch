import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldCrewResponseDataCrew,
  GetWorldCrewResponseDataCrewFromJSON,
  GetWorldCrewResponseDataCrewFromJSONTyped,
  GetWorldCrewResponseDataCrewToJSON,
} from './GetWorldCrewResponseDataCrew.ts';
import {
  GetWorldCrewResponseDataMembers,
  GetWorldCrewResponseDataMembersFromJSON,
  GetWorldCrewResponseDataMembersFromJSONTyped,
  GetWorldCrewResponseDataMembersToJSON,
} from './GetWorldCrewResponseDataMembers.ts';

export interface GetWorldCrewResponseData {
  crew?: GetWorldCrewResponseDataCrew | null;
  members: Array<GetWorldCrewResponseDataMembers>;
}

export function GetWorldCrewResponseDataFromJSON(json: any): GetWorldCrewResponseData {
  return GetWorldCrewResponseDataFromJSONTyped(json, false);
}

export function GetWorldCrewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCrewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'crew': !exists(json, 'crew') ? undefined : GetWorldCrewResponseDataCrewFromJSON(json['crew']),
    'members': ((json['members'] as Array<any>).map(GetWorldCrewResponseDataMembersFromJSON)),
  };
}

export function GetWorldCrewResponseDataToJSON(value?: GetWorldCrewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'crew': GetWorldCrewResponseDataCrewToJSON(value.crew),
    'members': ((value.members as Array<any>).map(GetWorldCrewResponseDataMembersToJSON)),
  };
}

