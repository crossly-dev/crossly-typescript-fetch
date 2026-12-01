import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldSpacesItemNext {
  title: string;
  kind: string;
  startsAt: string;
  endsAt: string;
}

export function ListWorldSpacesItemNextFromJSON(json: any): ListWorldSpacesItemNext {
  return ListWorldSpacesItemNextFromJSONTyped(json, false);
}

export function ListWorldSpacesItemNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpacesItemNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'kind': json['kind'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
  };
}

export function ListWorldSpacesItemNextToJSON(value?: ListWorldSpacesItemNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'kind': value.kind,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
  };
}

