import { exists, mapValues } from '../../runtime.ts';
export interface GetTcgCreatorGameResponseDataFrame {
  accent: string;
  ink: string;
}

export function GetTcgCreatorGameResponseDataFrameFromJSON(json: any): GetTcgCreatorGameResponseDataFrame {
  return GetTcgCreatorGameResponseDataFrameFromJSONTyped(json, false);
}

export function GetTcgCreatorGameResponseDataFrameFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameResponseDataFrame {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accent': json['accent'],
    'ink': json['ink'],
  };
}

export function GetTcgCreatorGameResponseDataFrameToJSON(value?: GetTcgCreatorGameResponseDataFrame | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accent': value.accent,
    'ink': value.ink,
  };
}

