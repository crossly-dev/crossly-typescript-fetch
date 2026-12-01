import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldPackagesItem,
  ListWorldPackagesItemFromJSON,
  ListWorldPackagesItemFromJSONTyped,
  ListWorldPackagesItemToJSON,
} from './ListWorldPackagesItem.ts';

export interface DeleteWorldPackageResponse {
  data: ListWorldPackagesItem;
}

export function DeleteWorldPackageResponseFromJSON(json: any): DeleteWorldPackageResponse {
  return DeleteWorldPackageResponseFromJSONTyped(json, false);
}

export function DeleteWorldPackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldPackageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListWorldPackagesItemFromJSON(json['data']),
  };
}

export function DeleteWorldPackageResponseToJSON(value?: DeleteWorldPackageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListWorldPackagesItemToJSON(value.data),
  };
}

