import { exists, mapValues } from '../../runtime.ts';
/**
 * ≤ 70 / ≤ 200.
 */
export interface TitleDescription2 {
  title?: string | null;
  description?: string | null;
}

export function TitleDescription2FromJSON(json: any): TitleDescription2 {
  return TitleDescription2FromJSONTyped(json, false);
}

export function TitleDescription2FromJSONTyped(json: any, ignoreDiscriminator: boolean): TitleDescription2 {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
  };
}

export function TitleDescription2ToJSON(value?: TitleDescription2 | null): any {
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

