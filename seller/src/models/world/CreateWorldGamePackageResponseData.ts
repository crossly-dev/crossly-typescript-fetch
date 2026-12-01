import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldGamePackageCheckResponseDataFits,
  CreateWorldGamePackageCheckResponseDataFitsFromJSON,
  CreateWorldGamePackageCheckResponseDataFitsFromJSONTyped,
  CreateWorldGamePackageCheckResponseDataFitsToJSON,
} from './CreateWorldGamePackageCheckResponseDataFits.ts';
import {
  CreateWorldGamePackageResponseDataPackage,
  CreateWorldGamePackageResponseDataPackageFromJSON,
  CreateWorldGamePackageResponseDataPackageFromJSONTyped,
  CreateWorldGamePackageResponseDataPackageToJSON,
} from './CreateWorldGamePackageResponseDataPackage.ts';
import {
  CreateWorldGamePackageResponseDataStore,
  CreateWorldGamePackageResponseDataStoreFromJSON,
  CreateWorldGamePackageResponseDataStoreFromJSONTyped,
  CreateWorldGamePackageResponseDataStoreToJSON,
} from './CreateWorldGamePackageResponseDataStore.ts';
import {
  CreateWorldGamePackageResponseDataVersion,
  CreateWorldGamePackageResponseDataVersionFromJSON,
  CreateWorldGamePackageResponseDataVersionFromJSONTyped,
  CreateWorldGamePackageResponseDataVersionToJSON,
} from './CreateWorldGamePackageResponseDataVersion.ts';

export interface CreateWorldGamePackageResponseData {
  _package: CreateWorldGamePackageResponseDataPackage;
  version: CreateWorldGamePackageResponseDataVersion;
  store: Array<CreateWorldGamePackageResponseDataStore>;
  fits: CreateWorldGamePackageCheckResponseDataFits;
  phoneCopies: number;
  wireCopies: number;
}

export function CreateWorldGamePackageResponseDataFromJSON(json: any): CreateWorldGamePackageResponseData {
  return CreateWorldGamePackageResponseDataFromJSONTyped(json, false);
}

export function CreateWorldGamePackageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_package': CreateWorldGamePackageResponseDataPackageFromJSON(json['package']),
    'version': CreateWorldGamePackageResponseDataVersionFromJSON(json['version']),
    'store': ((json['store'] as Array<any>).map(CreateWorldGamePackageResponseDataStoreFromJSON)),
    'fits': CreateWorldGamePackageCheckResponseDataFitsFromJSON(json['fits']),
    'phoneCopies': json['phoneCopies'],
    'wireCopies': json['wireCopies'],
  };
}

export function CreateWorldGamePackageResponseDataToJSON(value?: CreateWorldGamePackageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'package': CreateWorldGamePackageResponseDataPackageToJSON(value._package),
    'version': CreateWorldGamePackageResponseDataVersionToJSON(value.version),
    'store': ((value.store as Array<any>).map(CreateWorldGamePackageResponseDataStoreToJSON)),
    'fits': CreateWorldGamePackageCheckResponseDataFitsToJSON(value.fits),
    'phoneCopies': value.phoneCopies,
    'wireCopies': value.wireCopies,
  };
}

