import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3RaribleDraftResponseTypedDataDomain,
  CreateWeb3RaribleDraftResponseTypedDataDomainFromJSON,
  CreateWeb3RaribleDraftResponseTypedDataDomainFromJSONTyped,
  CreateWeb3RaribleDraftResponseTypedDataDomainToJSON,
} from './CreateWeb3RaribleDraftResponseTypedDataDomain.ts';
import {
  CreateWeb3RaribleDraftResponseTypedDataMessage,
  CreateWeb3RaribleDraftResponseTypedDataMessageFromJSON,
  CreateWeb3RaribleDraftResponseTypedDataMessageFromJSONTyped,
  CreateWeb3RaribleDraftResponseTypedDataMessageToJSON,
} from './CreateWeb3RaribleDraftResponseTypedDataMessage.ts';
import {
  CreateWeb3RaribleDraftResponseTypedDataTypes,
  CreateWeb3RaribleDraftResponseTypedDataTypesFromJSON,
  CreateWeb3RaribleDraftResponseTypedDataTypesFromJSONTyped,
  CreateWeb3RaribleDraftResponseTypedDataTypesToJSON,
} from './CreateWeb3RaribleDraftResponseTypedDataTypes.ts';

export interface CreateWeb3RaribleDraftResponseTypedData {
  domain: CreateWeb3RaribleDraftResponseTypedDataDomain;
  types: CreateWeb3RaribleDraftResponseTypedDataTypes;
  primaryType: string;
  message: CreateWeb3RaribleDraftResponseTypedDataMessage;
}

export function CreateWeb3RaribleDraftResponseTypedDataFromJSON(json: any): CreateWeb3RaribleDraftResponseTypedData {
  return CreateWeb3RaribleDraftResponseTypedDataFromJSONTyped(json, false);
}

export function CreateWeb3RaribleDraftResponseTypedDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3RaribleDraftResponseTypedData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'domain': CreateWeb3RaribleDraftResponseTypedDataDomainFromJSON(json['domain']),
    'types': CreateWeb3RaribleDraftResponseTypedDataTypesFromJSON(json['types']),
    'primaryType': json['primaryType'],
    'message': CreateWeb3RaribleDraftResponseTypedDataMessageFromJSON(json['message']),
  };
}

export function CreateWeb3RaribleDraftResponseTypedDataToJSON(value?: CreateWeb3RaribleDraftResponseTypedData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'domain': CreateWeb3RaribleDraftResponseTypedDataDomainToJSON(value.domain),
    'types': CreateWeb3RaribleDraftResponseTypedDataTypesToJSON(value.types),
    'primaryType': value.primaryType,
    'message': CreateWeb3RaribleDraftResponseTypedDataMessageToJSON(value.message),
  };
}

