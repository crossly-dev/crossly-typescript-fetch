import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldStaffApplicantsItemPosting {
  id: string;
  title: string;
  place: string;
}

export function ListWorldStaffApplicantsItemPostingFromJSON(json: any): ListWorldStaffApplicantsItemPosting {
  return ListWorldStaffApplicantsItemPostingFromJSONTyped(json, false);
}

export function ListWorldStaffApplicantsItemPostingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffApplicantsItemPosting {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'place': json['place'],
  };
}

export function ListWorldStaffApplicantsItemPostingToJSON(value?: ListWorldStaffApplicantsItemPosting | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'place': value.place,
  };
}

