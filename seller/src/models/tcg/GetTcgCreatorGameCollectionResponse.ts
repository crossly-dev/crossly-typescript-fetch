import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgCreatorGameCollectionResponse {
  data: { [key: string]: number; };
}

export function GetTcgCreatorGameCollectionResponseFromJSON(json: any): GetTcgCreatorGameCollectionResponse {
  return GetTcgCreatorGameCollectionResponseFromJSONTyped(json, false);
}

export function GetTcgCreatorGameCollectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameCollectionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': json['data'],
  };
}

export function GetTcgCreatorGameCollectionResponseToJSON(value?: GetTcgCreatorGameCollectionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': value.data,
  };
}

