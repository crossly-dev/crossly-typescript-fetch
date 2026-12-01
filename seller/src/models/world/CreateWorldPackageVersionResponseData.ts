import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldPackageVersionResponseDataPropagation,
  CreateWorldPackageVersionResponseDataPropagationFromJSON,
  CreateWorldPackageVersionResponseDataPropagationFromJSONTyped,
  CreateWorldPackageVersionResponseDataPropagationToJSON,
} from './CreateWorldPackageVersionResponseDataPropagation.ts';
import {
  GetWorldPackageResponseDataVersions,
  GetWorldPackageResponseDataVersionsFromJSON,
  GetWorldPackageResponseDataVersionsFromJSONTyped,
  GetWorldPackageResponseDataVersionsToJSON,
} from './GetWorldPackageResponseDataVersions.ts';
import {
  ListWorldPackagesItem,
  ListWorldPackagesItemFromJSON,
  ListWorldPackagesItemFromJSONTyped,
  ListWorldPackagesItemToJSON,
} from './ListWorldPackagesItem.ts';

export interface CreateWorldPackageVersionResponseData {
  _package: ListWorldPackagesItem;
  version: GetWorldPackageResponseDataVersions;
  /**
   * One entry per place that holds copies: what the auto-update did there.
   */
  propagation: Array<CreateWorldPackageVersionResponseDataPropagation>;
  /**
   * The new version had the same content as the latest: nothing was published.
   */
  unchanged: boolean;
}

export function CreateWorldPackageVersionResponseDataFromJSON(json: any): CreateWorldPackageVersionResponseData {
  return CreateWorldPackageVersionResponseDataFromJSONTyped(json, false);
}

export function CreateWorldPackageVersionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageVersionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_package': ListWorldPackagesItemFromJSON(json['package']),
    'version': GetWorldPackageResponseDataVersionsFromJSON(json['version']),
    'propagation': ((json['propagation'] as Array<any>).map(CreateWorldPackageVersionResponseDataPropagationFromJSON)),
    'unchanged': json['unchanged'],
  };
}

export function CreateWorldPackageVersionResponseDataToJSON(value?: CreateWorldPackageVersionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'package': ListWorldPackagesItemToJSON(value._package),
    'version': GetWorldPackageResponseDataVersionsToJSON(value.version),
    'propagation': ((value.propagation as Array<any>).map(CreateWorldPackageVersionResponseDataPropagationToJSON)),
    'unchanged': value.unchanged,
  };
}

