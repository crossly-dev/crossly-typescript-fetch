import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHallResponseDataExhibition {
  key: string;
  title: string;
  blurb: string;
  endsAt: string;
  next: string;
}

export function GetWorldHallResponseDataExhibitionFromJSON(json: any): GetWorldHallResponseDataExhibition {
  return GetWorldHallResponseDataExhibitionFromJSONTyped(json, false);
}

export function GetWorldHallResponseDataExhibitionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallResponseDataExhibition {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
    'blurb': json['blurb'],
    'endsAt': json['endsAt'],
    'next': json['next'],
  };
}

export function GetWorldHallResponseDataExhibitionToJSON(value?: GetWorldHallResponseDataExhibition | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
    'blurb': value.blurb,
    'endsAt': value.endsAt,
    'next': value.next,
  };
}

