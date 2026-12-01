import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropResponseDataDrop,
  CreateBrandingDropResponseDataDropFromJSON,
  CreateBrandingDropResponseDataDropFromJSONTyped,
  CreateBrandingDropResponseDataDropToJSON,
} from './CreateBrandingDropResponseDataDrop.ts';
import {
  PathMessage,
  PathMessageFromJSON,
  PathMessageFromJSONTyped,
  PathMessageToJSON,
} from '../common/PathMessage.ts';

export interface CreateBrandingDropResponseData {
  drop: CreateBrandingDropResponseDataDrop;
  problems: Array<PathMessage>;
}

export function CreateBrandingDropResponseDataFromJSON(json: any): CreateBrandingDropResponseData {
  return CreateBrandingDropResponseDataFromJSONTyped(json, false);
}

export function CreateBrandingDropResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'drop': CreateBrandingDropResponseDataDropFromJSON(json['drop']),
    'problems': ((json['problems'] as Array<any>).map(PathMessageFromJSON)),
  };
}

export function CreateBrandingDropResponseDataToJSON(value?: CreateBrandingDropResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'drop': CreateBrandingDropResponseDataDropToJSON(value.drop),
    'problems': ((value.problems as Array<any>).map(PathMessageToJSON)),
  };
}

