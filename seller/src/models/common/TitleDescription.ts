import { exists, mapValues } from '../../runtime.ts';
export interface TitleDescription {
  title: string;
  description: string;
}

export function TitleDescriptionFromJSON(json: any): TitleDescription {
  return TitleDescriptionFromJSONTyped(json, false);
}

export function TitleDescriptionFromJSONTyped(json: any, ignoreDiscriminator: boolean): TitleDescription {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': json['description'],
  };
}

export function TitleDescriptionToJSON(value?: TitleDescription | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
  };
}

