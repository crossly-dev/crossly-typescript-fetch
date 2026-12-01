import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioOutputResponseDataLines,
  GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSON,
  GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSONTyped,
  GetWorldExperiencePlaceStudioOutputResponseDataLinesToJSON,
} from './GetWorldExperiencePlaceStudioOutputResponseDataLines.ts';

export interface GetWorldExperiencePlaceStudioOutputResponseData {
  lines: Array<GetWorldExperiencePlaceStudioOutputResponseDataLines>;
  cursor: number;
  more: boolean;
}

export function GetWorldExperiencePlaceStudioOutputResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioOutputResponseData {
  return GetWorldExperiencePlaceStudioOutputResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioOutputResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioOutputResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lines': ((json['lines'] as Array<any>).map(GetWorldExperiencePlaceStudioOutputResponseDataLinesFromJSON)),
    'cursor': json['cursor'],
    'more': json['more'],
  };
}

export function GetWorldExperiencePlaceStudioOutputResponseDataToJSON(value?: GetWorldExperiencePlaceStudioOutputResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lines': ((value.lines as Array<any>).map(GetWorldExperiencePlaceStudioOutputResponseDataLinesToJSON)),
    'cursor': value.cursor,
    'more': value.more,
  };
}

