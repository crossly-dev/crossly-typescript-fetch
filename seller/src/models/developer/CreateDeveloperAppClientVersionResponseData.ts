import { exists, mapValues } from '../../runtime.ts';
import {
  ListDeveloperAppClientVersionsItem,
  ListDeveloperAppClientVersionsItemFromJSON,
  ListDeveloperAppClientVersionsItemFromJSONTyped,
  ListDeveloperAppClientVersionsItemToJSON,
} from './ListDeveloperAppClientVersionsItem.ts';
import {
  ListDeveloperAppConformanceRunsItem,
  ListDeveloperAppConformanceRunsItemFromJSON,
  ListDeveloperAppConformanceRunsItemFromJSONTyped,
  ListDeveloperAppConformanceRunsItemToJSON,
} from './ListDeveloperAppConformanceRunsItem.ts';

export interface CreateDeveloperAppClientVersionResponseData {
  version: ListDeveloperAppClientVersionsItem;
  run: ListDeveloperAppConformanceRunsItem;
}

export function CreateDeveloperAppClientVersionResponseDataFromJSON(json: any): CreateDeveloperAppClientVersionResponseData {
  return CreateDeveloperAppClientVersionResponseDataFromJSONTyped(json, false);
}

export function CreateDeveloperAppClientVersionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDeveloperAppClientVersionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': ListDeveloperAppClientVersionsItemFromJSON(json['version']),
    'run': ListDeveloperAppConformanceRunsItemFromJSON(json['run']),
  };
}

export function CreateDeveloperAppClientVersionResponseDataToJSON(value?: CreateDeveloperAppClientVersionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': ListDeveloperAppClientVersionsItemToJSON(value.version),
    'run': ListDeveloperAppConformanceRunsItemToJSON(value.run),
  };
}

