import { exists, mapValues } from '../../runtime.ts';
/**
 * `homeSlug`: the crew's hangout -- its owner's home, when they have one that is not locked (Wave 4.9).
 */
export interface GetWorldCrewResponseDataCrew {
  name: string;
  tag: string;
  code: string;
  owner: boolean;
  homeSlug?: string | null;
}

export function GetWorldCrewResponseDataCrewFromJSON(json: any): GetWorldCrewResponseDataCrew {
  return GetWorldCrewResponseDataCrewFromJSONTyped(json, false);
}

export function GetWorldCrewResponseDataCrewFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCrewResponseDataCrew {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'tag': json['tag'],
    'code': json['code'],
    'owner': json['owner'],
    'homeSlug': !exists(json, 'homeSlug') ? undefined : json['homeSlug'],
  };
}

export function GetWorldCrewResponseDataCrewToJSON(value?: GetWorldCrewResponseDataCrew | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'tag': value.tag,
    'code': value.code,
    'owner': value.owner,
    'homeSlug': value.homeSlug,
  };
}

