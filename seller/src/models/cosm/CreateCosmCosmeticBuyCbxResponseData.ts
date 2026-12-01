import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCosmCosmeticBuyCbxResponseDataOwnership,
  CreateCosmCosmeticBuyCbxResponseDataOwnershipFromJSON,
  CreateCosmCosmeticBuyCbxResponseDataOwnershipFromJSONTyped,
  CreateCosmCosmeticBuyCbxResponseDataOwnershipToJSON,
} from './CreateCosmCosmeticBuyCbxResponseDataOwnership.ts';

export interface CreateCosmCosmeticBuyCbxResponseData {
  ownership: CreateCosmCosmeticBuyCbxResponseDataOwnership;
  ownerships: Array<CreateCosmCosmeticBuyCbxResponseDataOwnership>;
  paidCents: number;
  paidBaseUnits: string;
}

export function CreateCosmCosmeticBuyCbxResponseDataFromJSON(json: any): CreateCosmCosmeticBuyCbxResponseData {
  return CreateCosmCosmeticBuyCbxResponseDataFromJSONTyped(json, false);
}

export function CreateCosmCosmeticBuyCbxResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmCosmeticBuyCbxResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ownership': CreateCosmCosmeticBuyCbxResponseDataOwnershipFromJSON(json['ownership']),
    'ownerships': ((json['ownerships'] as Array<any>).map(CreateCosmCosmeticBuyCbxResponseDataOwnershipFromJSON)),
    'paidCents': json['paidCents'],
    'paidBaseUnits': json['paidBaseUnits'],
  };
}

export function CreateCosmCosmeticBuyCbxResponseDataToJSON(value?: CreateCosmCosmeticBuyCbxResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ownership': CreateCosmCosmeticBuyCbxResponseDataOwnershipToJSON(value.ownership),
    'ownerships': ((value.ownerships as Array<any>).map(CreateCosmCosmeticBuyCbxResponseDataOwnershipToJSON)),
    'paidCents': value.paidCents,
    'paidBaseUnits': value.paidBaseUnits,
  };
}

