import { exists, mapValues } from '../../runtime.ts';
export interface MainSub {
  main?: string | null;
  sub?: string | null;
}

export function MainSubFromJSON(json: any): MainSub {
  return MainSubFromJSONTyped(json, false);
}

export function MainSubFromJSONTyped(json: any, ignoreDiscriminator: boolean): MainSub {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'main': !exists(json, 'main') ? undefined : json['main'],
    'sub': !exists(json, 'sub') ? undefined : json['sub'],
  };
}

export function MainSubToJSON(value?: MainSub | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'main': value.main,
    'sub': value.sub,
  };
}

