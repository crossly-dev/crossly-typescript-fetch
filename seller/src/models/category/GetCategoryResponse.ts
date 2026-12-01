import { exists, mapValues } from '../../runtime.ts';
export interface GetCategoryResponse {
  main: Array<string>;
  sub: { [key: string]: any; };
}

export function GetCategoryResponseFromJSON(json: any): GetCategoryResponse {
  return GetCategoryResponseFromJSONTyped(json, false);
}

export function GetCategoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCategoryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'main': json['main'],
    'sub': json['sub'],
  };
}

export function GetCategoryResponseToJSON(value?: GetCategoryResponse | null): any {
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

