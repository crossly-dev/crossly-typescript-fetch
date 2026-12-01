import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorImportResponseDataResult,
  GetCreatorImportResponseDataResultFromJSON,
  GetCreatorImportResponseDataResultFromJSONTyped,
  GetCreatorImportResponseDataResultToJSON,
} from './GetCreatorImportResponseDataResult.ts';

export interface GetCreatorImportResponseData {
  id: string;
  status: string;
  result: GetCreatorImportResponseDataResult;
  createdRefs: Array<string>;
  expiresAt: string;
}

export function GetCreatorImportResponseDataFromJSON(json: any): GetCreatorImportResponseData {
  return GetCreatorImportResponseDataFromJSONTyped(json, false);
}

export function GetCreatorImportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorImportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'result': GetCreatorImportResponseDataResultFromJSON(json['result']),
    'createdRefs': json['createdRefs'],
    'expiresAt': json['expiresAt'],
  };
}

export function GetCreatorImportResponseDataToJSON(value?: GetCreatorImportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'result': GetCreatorImportResponseDataResultToJSON(value.result),
    'createdRefs': value.createdRefs,
    'expiresAt': value.expiresAt,
  };
}

