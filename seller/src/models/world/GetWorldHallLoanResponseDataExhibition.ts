import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldHallLoanResponseDataExhibition {
  key: string;
  title: string;
  categorySlug: string;
  endsAt: string;
}

export function GetWorldHallLoanResponseDataExhibitionFromJSON(json: any): GetWorldHallLoanResponseDataExhibition {
  return GetWorldHallLoanResponseDataExhibitionFromJSONTyped(json, false);
}

export function GetWorldHallLoanResponseDataExhibitionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallLoanResponseDataExhibition {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
    'categorySlug': json['categorySlug'],
    'endsAt': json['endsAt'],
  };
}

export function GetWorldHallLoanResponseDataExhibitionToJSON(value?: GetWorldHallLoanResponseDataExhibition | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
    'categorySlug': value.categorySlug,
    'endsAt': value.endsAt,
  };
}

